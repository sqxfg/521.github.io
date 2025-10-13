<template>
  <div class="app-container">
    
    <el-row :gutter="10" class="mb8 mt18">
        <el-col :span="1.5">
          <el-button
            class="_btn"
            type="primary"
            plain
            @click="addlargeScreen('')"
          >
            推送
          </el-button>
        </el-col>

      </el-row>
<add

:rightDrawer="rightDrawer"
        :row="row"
        :type="type"
        ref="addLArgeScreen"
></add>
  </div>
</template>
<script >
import { addLargeScreen } from '@/api/aiModel/screen'
import add from './components/add.vue'
export default{
    components:{add},
    data(){
        return{
        isShow:false,
        }
    },
    methods:{
        addlargeScreen(row){
        this.$refs.addLArgeScreen.isShow=true
        },
        close(){
        this.isShow=false
        }
    }
}
</script>
<style lang="scss" scoped>

</style>