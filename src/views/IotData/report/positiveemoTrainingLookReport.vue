<template>
	<div class="allContent">

		<div class="_content">
			<div class="_top">
				<div class="scaleTitle">
					我的 的检测报告
				</div>
	
			</div>
			<div class="_body">
				<div class="scaleName">

                </div>
                <div class="intriduce border">
					<div class="topIcon">图形指标</div>
					<div class="textStyle" >
                  <!-- <echarts ref="newEcharts" :frequencyX="dataDetail.freq" :frequencyY="dataDetail.psd" :electroencephalogram="dataDetail.eeg" :histogramGraph="dataDetail.rrY"></echarts>
					     
                 -->
                </div> 
				</div>  
                <div class="intriduce border">
					<div class="topIcon">心率血氧参数</div>
					<div class="textStyle" >
                        <el-table :data="tableData" style="width: 100%">
                            <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="参考范围" />
    <el-table-column prop="name" label="单位" />
    <el-table-column prop="status" label="结论"    />
  </el-table>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">时域指标分析</div>
					<div class="textStyle" >
                        <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="参考范围" />
    <el-table-column prop="status" label="单位"    />
    <el-table-column prop="range" label="结论" />
  </el-table>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">频域指标分析</div>
					<div class="textStyle" >
                        <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="参数名称(单位)" />
    <el-table-column prop="status" label="检测数值"    />
    <el-table-column prop="range" label="参考范围" />
  </el-table>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">精神压力分析</div>
					<div class="textStyle" >
                        <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="小" />
    <el-table-column prop="name" label="正常" />
    <el-table-column prop="status" label="大"    />
    <el-table-column prop="range" label="结论" />
  </el-table>
  <div  style="margin:23px 0">
  <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="弱" />
    <el-table-column prop="name" label="正常" />
    <el-table-column prop="status" label="强"    />
    <el-table-column prop="range" label="结论" />
  </el-table>
</div>
  <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="消极" />
    <el-table-column prop="name" label="正常" />
    <el-table-column prop="status" label="焦虑"    />
    <el-table-column prop="range" label="结论" />
  </el-table>


					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">自主神经功能分析</div>
					<div class="textStyle" >
                        <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="差" />
    <el-table-column prop="name" label="正常" />
    <el-table-column prop="status" label="好"    />
    <el-table-column prop="range" label="结论" />
  </el-table>
  <div  style="margin-top: 23px;">
    <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
  </el-table>
  </div>

					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">心率血氧参数</div>
					<div class="textStyle" >
                        <el-table :data="tableData" style="width: 100%">
    <el-table-column prop="name" label="生理指标" />
    <el-table-column prop="status" label="指标值"    />
    <el-table-column prop="range" label="参考范围" />
    <el-table-column prop="status" label="结论"    />
  </el-table>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">结论</div>
					<div class="textStyle" >

					</div>
				</div>

                
			</div>

		</div>
		<div class="_btns">
			<el-button class="_btn" plain type="primary" @click="goExports()">导出</el-button>
			<el-button class="_btn" plain type="primary" @click="back()">返回</el-button>
		</div>
		<el-dialog v-model="showDialog" title="导出" width="500" @closed="dialogClosed()">
			<span>请选择报告类型</span>
			<div>
				<el-radio-group v-model="reportTemplate">
					<el-radio label="0">普通版</el-radio>
					<el-radio label="1">简易版</el-radio>
				</el-radio-group>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="showDialog=false">取消</el-button>
					<el-button type="primary" @click="exportsReport">
						确定
					</el-button>
				</div>
			</template>
		</el-dialog>
	</div>

</template>

<script setup>
import echarts from '../components/positiveEcharts.vue'
import { reactive } from 'vue'
const tableData = [
  {
    range: '脉搏频率（次/分）',
    name: '71',
    status: '60-120（次/分）',
  },
  {
    range: '脉搏频率（次/分）',
    name: '71',
    status: '60-120（次/分）',
  },
  {
    range: '脉搏频率（次/分）',
    name: '71',
    address: '60-120（次/分）',
  },
  {
    range: '脉搏频率（次/分）',
    name: '71',
    status: '60-120（次/分）',
  },
]
 const dataDetail=reactive(
    {
    gradeTired:'',
    gradeStabilization:'',
    indexTired:'',
    scaleList:[
        {status:0,name:'优秀'},
        {status:20,name:'良好'},
        {status:40,name:'一般'},
        {status:60,name:'较差'},
        {status:80,name:'差'},
    ],
 }
 )
</script>

<style lang="scss" scoped>
.w90p{
    width: 90px;
    text-align: center;
}
.zb-img {
    width: 16px;
    position: absolute;
    top: -26px;
    -webkit-transform: translateX(-50%);
    transform: translateX(-50%);
}
.w85{
    width: 100%;
    position: relative;
    color: #fff;
    margin-top: 2px;
    .img{
        width: 100%;
    }
}
.disflex{
    display: flex;
}
.h80p{
    height: 80px;
}
	.border_t {
		border-bottom: 1px solid #ebeef5;
	}

	.spanRowView {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}

	.fontStyle {
		font-weight: bold;
	}

	._btns {
		position: absolute;
		right: 10%;
		top: 4%;
	}

	.scaleName {
		font-size: 16px;
		font-weight: bold;
		width: 100%;
		height: 40px;
		line-height: 40px;
		text-align: center;
		background: #FF919266;
		margin-top: 20px;
	}

	.iconBox {
		width: 15px;
		height: 15px;
	}

	.love {
		display: flex;
		justify-content: space-around;
		width: 45px;
		align-items: center;
		margin-top: 10px;

	}

	.articleTitle {
		margin-bottom: 5px;
		font-size: 17px;
		font-weight: bold;
	}

	.contentStyle {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		width: 100%;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.articleContent {
		width: 80%;
	}

	.everyArticle {
		display: flex;
		justify-content: space-around;
		margin-top: 10px;
	}

	._left_img {
		width: 120px;
		height: 100px;
		border-radius: 2px;
		overflow: hidden;
	}

	.images {
		width: 100%;
		height: 100%;
	}

	.margin_t_10 {
		margin-top: 10px;
	}

	.factorText {
		font-size: 13px;
	}

	.margin_f_10 {
		margin-left: 10px;
	}

	.factorTitle {
		width: 100%;
		background-color: #FF919266;
		border-radius: 30px;
		color: #fff;
		height: 30px;
		line-height: 30px;
		font: 14px;
		display: flex;
		justify-content: center;
		margin-top: 20px;
	}

	.factorContent {
		width: 100%;
		padding: 0 10px 20px 10px;
	}

	.everyOne {
		display: flex;
		width: 75px;
		justify-content: space-between;
		align-items: center;
	}

	._display_row {
		display: flex;
		justify-content: space-between;
		width: 280px;
	}

	.titleStyle {
		display: flex;
		justify-content: space-between;
	}

	.icon {
		width: 12px;
		height: 12px;
		border-radius: 50%;
	}



	.topIcon {
		width: 150px;
		height: 43px;
		background: rgba(255, 145, 146, 0.4);
		position: absolute;
		top: 7px;
		border-radius: 15px;
		color: rgba(255, 0, 27, 1);
		text-align: center;
		line-height: 54px;
		left: 50%;
		transform: translate(-50%, -50%);
		font-weight: 700;
	}

	.intriduce {
		width: 100%;
		min-height: 100px;
		padding: 15px   30px;
		position: relative;
		border-radius: 20px;
		overflow: hidden;
		padding-top: 50px;
		margin-top: 20px;
		color: rgba(92, 92, 92, 1);
		font-size: 14px;

	}

	.form_item_content {
		margin-left: 20px;
		width: 250px;
		margin-bottom: 0px !important;
	}

	:deep(.el-form-item__label) {
		color: #fff !important;
		font-weight: 100;
	}

	._form {
		flex-wrap: wrap;
	}

	.information {
		width: 585px;
		font-size: 14px;
		border-radius: 10px;
		border: 1px dashed #fff;
		padding: 0;
		margin-top: 10px;
	}

	.border {
		border: 2px dashed #D2D2D2;
	}

	._top {
		width: 100%;
		background-image: url("@/assets/images/bgImage/reportBG.png");
		background-size: 100% 100%;
		padding: 20px;
		color: #fff;
		font-size: 20px;
	}

	._content {
		width: 55vw;
		padding: 10px;
		background-color: #fff;
		height: 94vh;
		overflow-y: auto;
	}

	.allContent {
		width: 100%;
		background-color: #aaa;
		display: flex;
		justify-content: center;
		display: flex;
		justify-content: center;
	}
    .scale-line{
        display: inline-block;
    height: 16px;
    vertical-align: top;
    line-height: 16px;
    text-align: center;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border-right: 1px solid rgba(0, 0, 0, .5);
    font-size: 13px;
            &.w10 {
                width: 10%;
            }
            &.w30 {
                width: 30%;
            }
            &.w40 {
                width: 40%;
            }
            &.w50 {
                width: 50%;
            }
            &.w60 {
                width: 60%;
            }

        }
        .radiusLeft{
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
}
.radiusRight{
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
}
.w60{
    width:60%
}
.w40{
    width:40%
}
.w30{
    width:30%
}
.w20{
    width:20%
}
.w50{
      width:50%
}
.w10{
    width:10%
}
</style>