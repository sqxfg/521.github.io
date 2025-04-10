<template>
    <div class="topTit">
    <div class="left">
        <img  @click="back" src="@/assets/logo/back.png" class="back-img" />
  <div class="back"  @click="back">返回</div>
  <div>{{routeName}}</div>
    </div>
    <div>   <el-button  size="large" type="primary" @click="newimge()">{{ exportName }}</el-button></div>
</div>
</template>
<script  setup>
 const {proxy} =getCurrentInstance()
const props = defineProps({
    routeName: {
    type: String,
    default: ''
  },
  export: {
    type: Function,
    default: false
  },
  exportName:{
	type: String,
	default: '导出历史记录'
  },
})
const	back=()=> {
				proxy.$router.go(-1)
			}
			const emits = defineEmits()
const newimge=()=>{
	console.log(122223)
	 proxy.export()

}
</script>




<style lang="scss" scoped>


		.topTit{
			display: flex;
			justify-content:space-between;
			width: 100%;
			background-color: #fff;
			height: 64px;
			padding: 0 1vw;
			box-shadow: inset 0 -2px 6px rgba(0, 0, 0, 0.1);
			line-height: 3.5;
            margin-bottom: 10px;
			.left{
				display: flex;
				align-items: center;
				color: #333;
	.back{
		margin: 0 15px  0 5px;
		color: #666;
		cursor: pointer;
	}
				img{
				width: 18px;
      height: auto;

	  cursor: pointer;
			}
			}

		
		}
</style>