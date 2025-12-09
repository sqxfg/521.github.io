<template>
    <canvas :class="cvsClass" :servertest="props.servertest" :width="props.width" :height="props.height" ref="cvs"></canvas>
</template>

<script setup>
import { ref, reactive, watch, nextTick } from 'vue'

const props = defineProps({
    // 是否开启服务端验证 
    servertest: {
        type: Boolean,
        default: true
    },

    width: {
        type: Number,
        default: 350
    },
    height: {
        type: Number,
        default: 45
    },
    strokeWidth: {
        type: Number,
        default: 5
    },

    // 滑块宽度
    dropWidth: {
        type: Number,
        default: 50
    },

    // 滑块颜色
    dropColor: {
        type: String,
        default: '#fff'
    },

    // 待验证文本色
    tipNoneColor: {
        type: String,
        default: '#000'
    },

    // 验证成功文本色
    tipSucColor: {
        type: String,
        default: '#fff'
    },

    // 验证中的文本色
    tipTestIngColor: {
        type: String,
        default: '#fff'
    },

    // 验证失败文本色
    tipTailColor: {
        type: String,
        default: '#ee0a24'
    },

    // 验证中提示
    testTip: {
        type: String,
        default: '正在验证...'
    },

    // 滑块背景色颜色
    slideColor: {
        type: String,
        default: '#e8e8e8'
    },

    // 滑块背景色颜色
    tipTxt: {
        type: String,
        default: '向右滑动验证'
    },

    // 验证通过背景色
    successBgColor: {
        type: String,
        default: '#07c160'
    },

    // 验证失败背景色
    tailBgColor: {
        type: String,
        default: '#ee0a24'
    },

    // 已激活的背景色
    activeBgColor: {
        type: String,
        default: '#e1e1e1'
    },

    // 验证中激活的背景色
    testIngBgColor: {
        type: String,
        default: '#ff976a'
    },

    // 验证成功文字提示
    successTip: {
        type: String,
        default: '太棒了，恭喜你验证通过！'
    },

    // 验证失败文字提示
    failTip: {
        type: String,
        default: '验证失败，请重试'
    },

    // 文本大小
    fontSize: {
        type: Number,
        default: 16
    },
})

const emit = defineEmits(['statu'])

let vfcx = null
const cvs = ref()
const cvsClass = ref('cur-none')

let vfcres = {
    startX: 0,
    endX: 0,
    timed: 0,
    guiji: [],
    width: props.width
}

const vfcStatu = reactive({
    statu: 'none'
})

watch(vfcStatu, res => {
    emit('statu', res, vfcres)
    
    if (res.statu === 'success') {
        vfcx.anmateOff = false
        vfcx.activeBgColor = props.successBgColor
        vfcx.tipTxt = props.successTip
        vfcx.colors.slideColor = props.successBgColor
        vfcx.evNone()
    } else if (res.statu === 'tail') {
        vfcx.reset()
        vfcx.tipTxt = props.failTip
        vfcx.fontColor = props.tipTailColor
        vfcx.draw()
    }  
})

/**
 * 验证器类
 */
class Vfcs {
    constructor(cvsEl, cvsClass, vfcres, vfcStatu, strokeWidth, dropWidth, fontSize, servertest, colors, tipTxt) {
        this.cvsEl = cvsEl
        this.vfcres = vfcres
        this.cvsClass = cvsClass
        this.strokeWidth = strokeWidth
        this.dropWidth = dropWidth
        this.vfcStatu = vfcStatu

        this.colors = colors
        this.fontSize = fontSize
        this.dwonIsPath = false
        this.ctx = null
        this.allTipTxts = tipTxt
        this.tipTxt = this.allTipTxts.tipTxt

        this.fontColor = this.colors.tipNoneColor
        this.activeBgColor = this.colors.activeBgColor

        this.servertest = servertest

        this.guiji = []
        this.startTime = 0
        this.endTime = 0
        this.startX = 0
        this.startY = 0
        this.moveX = 0
        this.moveY = 0
        this.fontOp = 1
        this.met = false

        this.offX = 0
        this.minX = this.strokeWidth / 2
        this.maxX = this.cvsEl.width - this.dropWidth - this.strokeWidth
        this.dropX = this.minX + this.offX
        this.toTouchEnd = false

        this.isDown = false

        this.testAm = null
        this.anmateOff = true

        // 保存事件处理函数的引用，用于移除监听
        this.moveHandler = this.move.bind(this)
        this.upHandler = this.up.bind(this)
        
        this.init()
    }

    init() {
        this.ctx = this.cvsEl.getContext('2d')
        this.draw()
        
        // 绑定开始事件到canvas
        this.cvsEl.addEventListener('touchstart', this.down.bind(this))
        this.cvsEl.addEventListener('mousedown', this.down.bind(this))
    }

    draw() {
        let cW = this.cvsEl.width,
            cH = this.cvsEl.height,
            c = this.ctx

        c.clearRect(0, 0, cW, cH)
        c.globalAlpha = this.fontOp

        c.fillRect(0, 0, cW, cH)
        c.fillStyle = this.colors.slideColor
        c.strokeStyle = this.colors.slideColor
        c.lineWidth = this.strokeWidth
        c.fillRect(0, 0, cW, cH)
        c.strokeRect(0, 0, cW, cH)

        // 激活背景色
        c.fillStyle = this.activeBgColor
        c.strokeStyle = this.activeBgColor
        c.fillRect(this.minX + 2, this.minX, this.offX, cH - this.strokeWidth)
        
        // 文本提示
        c.textAlign = "center"
        c.textBaseline = 'middle'
        c.fillStyle = this.fontColor
        c.font = `${this.fontSize}px 黑体`
        c.fillText(this.tipTxt, cW / 2, cH / 2)

        // 验证失败、待验证、验证中
        if (this.vfcStatu.statu === 'none' || this.vfcStatu.statu === 'testing' || this.vfcStatu.statu === 'servertest' || this.vfcStatu.statu === 'tail') {
            // 滑块 
            c.beginPath()
            c.fillStyle = this.colors.dropColor
            c.rect(this.dropX, this.minX, this.dropWidth, cH - this.strokeWidth)
            c.fill()

            // 箭头  
            c.lineWidth = 2
            // 右边箭头
            c.moveTo(this.dropX + this.dropWidth / 1.7 - 5, this.strokeWidth + 10)
            c.lineTo(this.dropX + this.dropWidth / 1.7 + 5, cH / 2)
            c.lineTo(this.dropX + this.dropWidth / 1.7 - 5, cH - this.strokeWidth - 10)
            // 左边箭头
            c.moveTo(this.dropX + this.dropWidth / 1.7 - 15, this.strokeWidth + 10)
            c.lineTo(this.dropX + this.dropWidth / 1.7 - 5, cH / 2)
            c.lineTo(this.dropX + this.dropWidth / 1.7 - 15, cH - this.strokeWidth - 10)
            c.stroke()
            c.closePath()

        } else if (this.vfcStatu.statu === 'success') {
            // 滑块 
            c.beginPath()
            c.fillStyle = this.colors.dropColor
            c.rect(this.dropX, this.minX, this.dropWidth, cH - this.strokeWidth)
            c.fill()
            c.closePath()

            // 圈
            c.beginPath()
            c.fillStyle = this.colors.successBgColor
            c.arc(this.dropWidth / 2 + this.dropX, cH / 2, cH / 3, 0, 2 * Math.PI)
            c.fill()
            c.closePath()

            // 勾
            c.beginPath()
            c.lineWidth = 3
            c.lineJoin = "bevel"
            c.lineCap = "round"
            c.strokeStyle = this.colors.dropColor
            c.moveTo(this.dropX + this.dropWidth / 2 - 8, cH / 2 + 1)
            c.lineTo(this.dropX + this.dropWidth / 2.1, cH / 1.6)
            c.lineTo(this.dropX + this.dropWidth / 2 + 8, cH / 2 - 5)
            c.stroke()
            c.closePath()
        }
    }

    down(ev) {
        if (this.vfcStatu.statu === 'testing' || this.vfcStatu.statu === 'servertest') return
        
        ev.preventDefault()
        
        // 判断事件类型
        const isTouch = ev.type === 'touchstart'
        const clientX = isTouch ? ev.touches[0].clientX : ev.clientX
        const clientY = isTouch ? ev.touches[0].clientY : ev.clientY
        
        const rect = this.cvsEl.getBoundingClientRect()
        this.startX = clientX - rect.left
        this.startY = clientY - rect.top
        
        // 检查是否按在滑块上
        this.ctx.beginPath()
        this.ctx.rect(this.dropX, this.minX, this.dropWidth, this.cvsEl.height - this.strokeWidth)
        this.dwonIsPath = this.ctx.isPointInPath(this.startX, this.startY)
        this.ctx.closePath()
        
        if (!this.dwonIsPath) return
        
        this.isDown = true
        this.startTime = new Date().getTime()
        
        // 绑定移动和抬起事件到document（解决鼠标移出canvas的问题）
        if (isTouch) {
            document.addEventListener('touchmove', this.moveHandler, { passive: false })
            document.addEventListener('touchend', this.upHandler)
        } else {
            document.addEventListener('mousemove', this.moveHandler)
            document.addEventListener('mouseup', this.upHandler)
        }
        
        // 鼠标样式
        if (!isTouch) {
            this.cvsClass.value = 'cur'
        }
    }

    move(ev) {
        if (!this.isDown || this.vfcStatu.statu === 'testing' || this.vfcStatu.statu === 'servertest') return
        
        ev.preventDefault()
        
        // 判断事件类型
        const isTouch = ev.type === 'touchmove'
        const clientX = isTouch ? ev.touches[0].clientX : ev.clientX
        const clientY = isTouch ? ev.touches[0].clientY : ev.clientY
        
        const rect = this.cvsEl.getBoundingClientRect()
        this.moveX = clientX - rect.left
        this.moveY = clientY - rect.top
        
        // 记录轨迹
        const x = Number(this.moveX.toFixed(2))
        const y = Number(this.moveY.toFixed(2))
        const moveTime = new Date().getTime()
        this.guiji.push({ x, y, moveTime })
        
        // 计算偏移量（基于起始点）
        this.offX = this.moveX - this.startX
        
        // 限制滑块移动范围
        if (this.offX > this.maxX) this.offX = this.maxX
        if (this.offX < 0) this.offX = 0
        
        this.dropX = this.minX + this.offX
        
        // 检查是否到达终点
        this.toTouchEnd = this.touchDrosToEnd()
        
        this.draw()
    }

    up(ev) {
        if (!this.isDown) return
        
        // 移除document上的事件监听
        document.removeEventListener('touchmove', this.moveHandler)
        document.removeEventListener('touchend', this.upHandler)
        document.removeEventListener('mousemove', this.moveHandler)
        document.removeEventListener('mouseup', this.upHandler)
        
        this.endTime = new Date().getTime()
        this.vfcres.startX = this.startX
        this.vfcres.endX = this.dropX + this.dropWidth + this.minX
        this.vfcres.timed = this.endTime - this.startTime
        this.vfcres.guiji = this.guiji
        this.vfcres.width = this.cvsEl.width
        
        this.dwonIsPath = false
        this.isDown = false
        
        // 鼠标样式重置
        this.cvsClass.value = 'cur-none'
        
        // 未滑动到尾部
        if (!this.toTouchEnd) {
            this.resetSlider()
            this.tipTxt = this.allTipTxts.failTip
            this.fontColor = this.colors.tipTailColor
            this.draw()
        } else {
            // 滑动到尾部
            this.vfcStatu.statu = 'testing'
            this.testAdmate()
            this.fontColor = this.colors.tipTestIngColor
            this.tipTxt = this.allTipTxts.testTip
            this.activeBgColor = this.colors.testIngBgColor
            this.dropX = this.maxX + this.minX
            
            const test = this.testVer()
            
            setTimeout(() => {
                if (test === 'success') {
                    if (this.servertest === true) {
                        this.vfcStatu.statu = 'servertest'
                    } else {
                        this.vfcStatu.statu = 'success'
                    }
                } else {
                    this.vfcStatu.statu = 'tail'
                }
            }, 1000)
            
            this.draw()
        }
        
        this.guiji = []
    }

    resetSlider() {
        this.dropX = this.minX
        this.offX = 0
    }

    reset() {
        this.resetSlider()
        this.anmateOff = false
        this.activeBgColor = this.colors.activeBgColor
        this.fontColor = this.colors.tipNoneColor
        this.tipTxt = this.allTipTxts.tipTxt
        this.toTouchEnd = false
        this.guiji = []
        this.draw()
    }

    evNone() {
        this.cvsEl.removeEventListener('touchstart', this.down.bind(this))
        this.cvsEl.removeEventListener('mousedown', this.down.bind(this))
    }

    testAdmate() {
        if (this.met === false && this.fontOp >= 1) {
            this.met = true
        } else if (this.met === true && this.fontOp <= .5) {
            this.met = false
        }
        this.met === false ? this.fontOp += .015 : this.fontOp -= .015

        this.draw()
        cancelAnimationFrame(this.testAm)
        this.testAm = window.requestAnimationFrame(this.testAdmate.bind(this))

        if (this.anmateOff === false) {
            cancelAnimationFrame(this.testAm)
            this.fontOp = 1
            this.testAm = null
            this.met = false
            this.anmateOff = true
        }
    }

    touchDrosToEnd() {
        const x = this.offX + this.dropWidth + this.strokeWidth
        return x >= this.cvsEl.width
    }

    /**
     * 滑动轨迹信息
     */
    arrCmp() {
        const repeatX = []
        const repeatY = []
        const timed = []

        const chaArr = this.guiji.reduce((prev, itm, i, arr) => {
            if (i === arr.length - 1) return prev
            const nv = arr[i + 1]
            const chaX = Number((nv.x - itm.x).toFixed(2))
            const chaY = Number((nv.y - itm.y).toFixed(2))
            const timeCha = nv.moveTime - itm.moveTime
            timed.push(timeCha)

            const repeatXIndex = repeatX.findIndex(item => item.num === chaX)
            const repeatYIndex = repeatY.findIndex(item => item.num === chaY)

            if (repeatXIndex === -1) {
                repeatX.push({ num: chaX, count: 1 })
            } else {
                repeatX[repeatXIndex].count++
            }

            if (repeatYIndex === -1) {
                repeatY.push({ num: chaY, count: 1 })
            } else {
                repeatY[repeatYIndex].count++
            }

            prev.push({ x: chaX, y: chaY })
            return prev
        }, [])

        const findXCount = repeatX.map(it => it.count)
        const findYCount = repeatY.map(it => it.count)

        const repeatMaxXCount = Math.max(...findXCount)
        const repeatMaxYCount = Math.max(...findYCount)
        const repeatMaxTimed = Math.max(...timed)

        return {
            chaArr,
            repeatX,
            repeatY,
            repeatMaxXCount,
            repeatMaxYCount,
            repeatMaxTimed
        }
    }

    // 前端验证
    testVer() {
        if (this.vfcres.timed < 50) return 'tail'

        const sliderInfo = this.arrCmp()

        const timeTest = sliderInfo.repeatMaxTimed === sliderInfo.chaArr.length
        if (timeTest === true) return 'tail'

        if (sliderInfo.repeatMaxXCount === sliderInfo.chaArr.length) return 'tail'

        if (sliderInfo.repeatMaxYCount === sliderInfo.chaArr.length) return 'tail'

        return 'success'
    }
}

nextTick(() => {
    const colors = {
        activeBgColor: props.activeBgColor,
        testIngBgColor: props.testIngBgColor,
        successBgColor: props.successBgColor,
        tipSucColor: props.tipSucColor,
        tipTailColor: props.tipTailColor,
        tipTestIngColor: props.tipTestIngColor,
        tipNoneColor: props.tipNoneColor,
        dropColor: props.dropColor,
        slideColor: props.slideColor,
    }

    const tipTxt = {
        testTip: props.testTip,
        tipTxt: props.tipTxt,
        successTip: props.successTip,
        failTip: props.failTip,
    }

    vfcx = new Vfcs(
        cvs.value,
        cvsClass,
        vfcres,
        vfcStatu,
        props.strokeWidth,
        props.dropWidth,
        props.fontSize,
        props.servertest,
        colors,
        tipTxt
    )
})
</script>

<style scoped>
.cur {
    cursor: pointer;
    user-select: none;
}

.cur-none {
    cursor: default;
    user-select: none;
}

canvas {
    display: block;
    border-radius: 4px;
}
</style>
