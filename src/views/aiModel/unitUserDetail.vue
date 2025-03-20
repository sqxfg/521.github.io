<template>
    <div  class="container">
        <div class="topTit">
    <div class="left">
        <img  @click="back" src="@/assets/logo/back.png" class="back-img" />
  <div class="back"  @click="back">返回</div>
  <div>怎么设置小程序的科普</div>
    </div>
    <div  class="disflex">   

        <el-input
      v-model="data.input4"
      style="width: 240px;height: 40px;"
      placeholder="Type something"
    >

    </el-input>
    <div class="iconel">
        <el-icon :size="20" class="el-input__icon"><search /></el-icon>
    </div>

    </div>
</div>
    </div>
</template>
<script setup>
import { reactive } from "vue";

const data=reactive({
    input4:'',
})
</script>
<style lang="scss" scoped>
.container{
    width: 100%;
		background-color: #F7F8F9;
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
     
            .disflex{
                display: flex;
             padding-top: 10px;
       
            }
            .iconel{
        
                width: 40px;
                height: 40px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
        
}
</style>