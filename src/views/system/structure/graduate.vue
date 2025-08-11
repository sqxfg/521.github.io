<template>
    
<div class="app-containers">
    <backTop backTitle="毕业"></backTop>
    <div class="centerBody"   >
   <div class="announce">注意:设为毕业后，该组织及组织下的所有下级组织和组织内人员，都将变更为已毕业，请您谨慎操作!
</div>
        <el-tree
        class="trees"
    :data="tableData"
    show-checkbox
    node-key="id"
    ref="tree"
    :props="defaultProps"
  />
    </div>
        <div class="_btns">
            <el-button size="large"   @click="cancel()" class="cancel">取消</el-button>
            <el-button size="large"   type="primary"   @click="setCheckedNodes()" >确定</el-button>
                </div>
</div>  
        </template>
<script  setup>

import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref } from "vue"
import { getStructure, graduationGrade } from "@/api/system/structure";
import { getStorage, getTenantName, getToken } from "@/utils/auth";
const { proxy } = getCurrentInstance();

const defaultProps = {
  children: 'children',
  label: 'strName',
}


const tree = ref(null);
const tableData=ref([]);
onMounted(() => {
    getList();
  });
  const setCheckedNodes= () => {
    const checkedNodes = tree.value.getCheckedNodes().map(item => toRaw(item));
    console.log(checkedNodes,1)
    const result = checkedNodes.filter(item => item.strType ==0).map(item => item.strId);
    if (result.length == 0) {
      ElMessage({
        type: 'warning',
        message: '请选择要毕业的组织',
      });
      return;
    }
    ElMessageBox.confirm(
        '你是否要将已选择的组织，设置为已毕业？该操作不可逆请您谨慎操作！',
        '提示',
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(() => {


    graduationGrade(result).then(res => {
        if (res.code == 200) {
            proxy.$message({
                type: "success",
                message: "操作成功"
            });
          setTimeout(() => {
            proxy.$router.back();
          }, 200);
        } else {
            proxy.$message({
                type: "error",
                message: res.msg
            });
        }
    }).catch(err => {
        console.error(err);
        proxy.$message({
            type: "error",
            message: "操作失败，请稍后再试"
        });
    })
})
        .catch(() => {
            ElMessage({
                type: 'info',
                message: '操作已取消',
            })
        })


  };
  const cancel = () => {
    ElMessageBox.confirm(
        '你是否要取消批量毕业操作？',
        '提示',
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(() => { proxy.$router.back(); }).catch(() => {
            ElMessage({
                type: 'info',
                message: '操作已取消',
            })
        })

   
};
  const getList=()=>{
   
      getStructure({orgId:getStorage("orgId")}).then((res) => {
        tableData.value = res.data;
        console.log(tableData.value)
        // this.expandRowKeys = this.getFirstNodeKeys(this.tableData);
  
      });
    }
</script>
<style  lang="scss" scoped>
.app-containers {
    width: 100vw;
    min-height: 91vh;
    padding: 0 0 20px;
    background-color: #F5F6FA;

    .top {
        display: flex;

        padding: 20px;
    }

    .allTitle {
        display: flex;
    }

    .centerBody {
        width: 96%;
        margin: 1% 2%;
        height: 80vh;
        font-size: 20px;
        color: #333;
        background-color: #fff;
        border-radius: 15px;
        padding: 20px;
        overflow: auto;

        .line {
            width: 4px;
            margin: 5px 5px 0 0;
            height: 19px;
            background: #3794fe;
            border-radius: 3px 3px 3px 3px;
        }

        .littleTit {
            font-family: Alibaba PuHuiTi 2.0;
            font-weight: 400;
            font-size: 14px;
            line-height: 28px;
            letter-spacing: 0%;
            color: #666;
        }
    }
}

.oneCenter{
    width: 100%;
    height: 100%;
    text-align: center;
    img{
        width: 500px;
        height:auto;
    }
    .zdy_btn{
        width: 500px;
        cursor: pointer;
        height: 60px;
        line-height: 60px;
        text-align: center;
        background: #409EFF;
        color: #fff;
        font-size: 16px;
        margin: 10px auto;
        border-radius: 10px;
    }
    .bodyss{
        text-align: left;
        width: 60%;
        margin: 0 33%;
        font-size:14px ;
    }
}
._btns {
    position: relative;
    background-color: #fff;
    display: flex;
    align-items: center;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50px;
    line-height: 50px;
    box-shadow: 0px -5px 5px 0px rgba(0, 0, 0, 0.1);

    z-index: 99
}
.el-button--large {
    width: 150px;
    margin: 0 4%;
}
.trees {
    width: 100%;
    height: 100%;
    overflow: auto;
    font-size: 16px;
 
}
.announce{
    color: red;
    margin-bottom:20px;
    font-size: 14px;
}
</style>