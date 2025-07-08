<template>
    <div class="app-containers">
        <backTop backTitle="年度升级"></backTop>
        <div class="centerBody"   v-if="type=='0'">
            <div class="oneCenter">
                <div>
                <img src="@/assets/images/updaGrade.png" />
                </div>
        <div class="zdy_btn"  @click="setBtns">
         智能分析你单位下所有可升级的组织
        </div>
        <div  class="bodyss">
            1：系统会主动分析您单位下所有的年级组织进行升级，升级后将年级和其下属所有组织进行升级。<br/>

2：升级后可能会对您单位的子管理员数据权限进行变更，请您知晓！<br/>

3：升级后将不对历史测评数据进行变动。<br/>

4：升级前请您仔细核对升级后的数据，以免数据冲突给您造成不必要的麻烦。<br/>

5：升级后系统会为您增加新的年级组织，请将本年度的入学新生添加至此组织下<br/>

6：升级后毕业人员的账号将置为禁用状态；如需启用请单独设置<br/>

7：升级前请确保你的年级信息已补充完整；【年级】组织类型缺少年级信息将无法完成升级<br/>
        </div>
            </div>
        </div>
        <div class="centerBody"   v-if="type=='1'">
            <div class="top">
                <div class="line"></div>
                <div class="bigTit">
                    年度升级
                    <div class="littleTit">升级后将会按照组织架构依次升级；所有管理员数据权限等一块进行同步，请您知晓</div>
                </div>
            </div>
            <div class="min-h-screen bg-gray-50 py-8">
                <div class="mx-auto max-w-7xl ">
                    <div class="mb-8 flex items-center gap-8">
                        <div class="flex items-center gap-2">
                            <el-icon class="text-green-500">
                                <CircleCheckFilled />
                            </el-icon>
                            <span class="text-sm text-gray-600">可升级标识</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <el-icon class="text-red-500">
                                <CircleCloseFilled />
                            </el-icon>
                            <span class="text-sm text-gray-600">不可升级标识</span>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-8 relative">
                        <div class="absolute left-1-2 top-1-2 -translate-x-1-2 -translate-y-1-2 text-gray-400">
                            <el-icon class="text-4xl">
                                <Right />
                            </el-icon>
                        </div>
                        <!-- 左侧 -->
                        <div class="rounded-lg bg-gray-100 p-6">
                            <h2 class="mb-6 text-lg font-medium">升级前组织信息</h2>
                            <el-table :data="beforeData" row-key="id" :tree-props="{ children: 'children' }">
                                <el-table-column prop="strName" label="组织">
                                    <template #default="{ row }">
                                        <span v-if="row.upgrade == '0'">{{ row.strName }}</span>
                                        <span style="color: #999;" v-else>{{ row.strName }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="grade" label="年级信息" />
                                <el-table-column label="升级标识">
                                    <template #default="{ row }">
                                        <el-icon v-if="row.upgrade == '0'" color="#3794FE" class="text-green-500">
                                            <CircleCheckFilled />
                                        </el-icon>
                                        <el-icon color="#3794FE" v-else class="text-red-500">
                                            <CircleCloseFilled />
                                        </el-icon>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </div>
                        <!-- 右侧 -->
                        <div class="rounded-lg bg-blue-50 p-6">
                            <h2 class="mb-6 text-lg font-medium">升级后组织信息</h2>
                            <el-table :data="afterData" row-key="id" :tree-props="{ children: 'children' }">
                                <el-table-column prop="strName" label="组织">
                                    <template #default="{ row }">
                                        <span v-if="row.upgrade == '0'">{{ row.strName }}</span>
                                        <span style="color: #999;" v-else>{{ row.strName }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column label="变动标识">
                                    <template #default="{ row }">
                                        <div v-if="row.status == '3'" class="newRow">NEW</div>

                                    </template>
                                </el-table-column>
                                <el-table-column prop="grade" label="年级信息" />
                            </el-table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="centerBody"   v-if="type=='2'">
            <div class="last">
                <img src="@/assets/images/updataSuccess.png" />
                <div>{{message}}</div>
                </div>
             
        </div>
        <div class="_btns" v-if="type!='0'">
            <el-button size="large"  v-if="type=='1'" @click="cancel()" class="cancel">取消</el-button>
          
            <el-button type="primary" v-if="type=='1'" size="large"   :disabled="disabled" @click="submitForm()">升级</el-button>
            <el-button type="primary" v-if="type=='2'" @click="cancel()" size="large" >返回列表</el-button>
        </div>
    </div>
</template>
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { selectUpgradeStructureList, upgrade } from "@/api/system/structure";
import { getCurrentInstance, onMounted, ref, toRefs } from "vue";


const disabled = ref(false);
const beforeData = ref([
    {
        id: 1,
        name: '济南实验中学',
        grade: '--',
        setList:'',
        upgradeable: false,
        children: [
            { id: 11, name: '一年级', grade: '2025级', upgradeable: true },
            { id: 12, name: '二年级', grade: '2025级', upgradeable: true },
            { id: 13, name: '三年级', grade: '2025级', upgradeable: true },
            { id: 14, name: '四年级', grade: '2025级', upgradeable: true },
            { id: 15, name: '五年级', grade: '2025级', upgradeable: false },
            { id: 16, name: '六年级', grade: '2025级', upgradeable: false },
            { id: 17, name: '初一', grade: '2025级', upgradeable: true },
            { id: 18, name: '初二', grade: '2025级', upgradeable: true },
            { id: 19, name: '初三', grade: '2025级', upgradeable: false },
            { id: 20, name: '九年级-已毕业', grade: '2016级', upgradeable: false },
            { id: 21, name: '教职工组织', grade: '--', upgradeable: false }
        ]
    }
]);

const afterData = ref([
    {
        id: 1,
        name: '济南实验中学',
        grade: '--',
        children: [
            { id: 11, name: '一年级', grade: '2025级', isNew: true },
            { id: 12, name: '二年级', grade: '2025级' },
            { id: 13, name: '三年级', grade: '2025级' },
            { id: 14, name: '四年级', grade: '2025级', isNew: true },
            { id: 15, name: '五年级', grade: '2025级' },
            { id: 16, name: '六年级', grade: '2025级' },
            { id: 17, name: '初一', grade: '2025级', isNew: true },
            { id: 18, name: '初二', grade: '2025级' },
            { id: 19, name: '初三', grade: '2025级' },
            { id: 20, name: '九年级-已毕业', grade: '2016级' },
            { id: 21, name: '教职工组织', grade: '--' }
        ]
    }
]);


const  message = ref('升级成功')
const  type = ref(0)
const { proxy } = getCurrentInstance();

onMounted(() => {

    getLoad();
});
const submitForm = () => {
    disabled.value = true; // 禁用按钮，防止重复提交
    ElMessageBox.confirm(
        '你是否要进行升级操作？该操作不可逆，请您谨慎操作！',
        '提示',
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(() => {
            // 提交升级请求
            upgrade().then(res => {
                if (res.code === 200) {
                    message.value = res.data.message || '升级成功';
              
                    type.value = 2; // 重置类型
                } else {
                    type.value = 1; // 升级失败，仍然显示升级界面
                    proxy.$message.error(res.msg);
                }
                disabled.value = false; // 
            }).catch(err => {
                disabled.value = false; // 
                type.value = 1; // 升级失败，仍然显示升级界面
                proxy.$message.error('升级失败，请稍后再试');
            });

        })
        .catch(() => {
            disabled.value = false; // 取消操作，重新启用按钮
            ElMessage({
                type: 'info',
                message: 'Delete canceled',
            })
        })
};
const setBtns = () => {
    console.log(disabled.value)
    if(!disabled.value) {
        type.value = 1; // 设置为升级界面
    }else{

    }

   
};
const cancel = () => {
    proxy.$router.back();
};
const getLoad = () => {
    selectUpgradeStructureList().then(res => {
        if (res.code === 200) {
            let dataList = res.data
            // 获取第一项
            const firstItem = dataList.afterUpgrade[0];
       
            // 从第二项开始的所有项
            const otherItems = dataList.afterUpgrade.slice(1).filter(item => item.level ==0||item.level==1); 
            console.log(otherItems)
            // 将其他项移动到第一项的 children 属性中
            firstItem.children = otherItems;

            // 更新数组，只保留第一项
            afterData.value = [firstItem];
         

            const firstItemBefore = dataList.beforeUpgrade[0];
            firstItemBefore.upgrade = 1
            // 从第二项开始的所有项
            const otherItemsBefore = dataList.beforeUpgrade.slice(1).filter(item => item.level ==0||item.level==1); ;

            // 将其他项移动到第一项的 children 属性中
            firstItemBefore.children = otherItemsBefore;

            // 更新数组，只保留第一项
            beforeData.value = [firstItemBefore];
            // beforeData.value = res.data.before;
            // afterData.value = res.data.after;
        } else {
            proxy.$message.error(res.msg);
            disabled.value = true;
        }
    }).catch(err => {
        disabled.value = true;
    });
}
</script>


<style lang="scss" scoped>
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

.min-h-screen {}

.bg-gray-50 {
    background-color: #fff;
}

.py-8 {
    padding-top: 2rem;
    padding-bottom: 2rem;
}

.mx-auto {
    margin-left: auto;
    margin-right: auto;
}

.max-w-7xl {
    max-width: 95rem;
}



.mb-8 {
    margin-bottom: 2rem;
}

.flex {
    display: flex;
}

.items-center {
    align-items: center;
}

.gap-8 {
    gap: 6rem;
}

.text-green-500 {
    color: #4ade80;
}

.text-red-500 {
    color: #f56565;
}

.text-sm {
    font-size: 0.875rem;
}

.text-gray-600 {
    color: #6b7280;
}

.grid {
    display: grid;
}

.grid-cols-2 {
    grid-template-columns: repeat(2, 1fr);
}



.relative {
    position: relative;
}

.absolute {
    position: absolute;
}

.left-1-2 {
    left: 47%;
}

.top-1-2 {
    top: 50%;
}

.translate-x-1-2 {
    transform: translateX(-50%);
}

.translate-y-1-2 {
    transform: translateY(-50%);
}

.text-gray-400 {
    color: #3794FE;
}

.text-4xl {
    font-size: 5rem;
}

.rounded-lg {
    border-radius: 0.5rem;
}

.bg-gray-100 {
    background-color: #f3f4f6;
}

.p-6 {
    padding: 1.5rem;
}

.bg-blue-50 {
    background-color: #eff6ff;
}

.text-lg {
    font-size: 1.125rem;
}

.font-medium {
    font-weight: 500;
    text-align: center;
    margin-bottom: 10px;
}

.el-table {
    width: 100%;
    border-collapse: collapse;
}

.el-table th,
.el-table td {
    padding: 0.5rem;
    text-align: left;
    border-bottom: 1px solid #e2e8f0;
}

.el-table th {
    background-color: #f7fafc;
}

.el-table tr:hover {
    background-color: #f9fafb;
}

.text-white {
    color: #fff;
}

.rounded {
    border-radius: 0.25rem;
}

.px-2 {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
}

.py-0\.5 {
    padding-top: 0.125rem;
    padding-bottom: 0.125rem;
}

.text-xs {
    font-size: 0.75rem;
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

.newRow {
    width: 55px;
    height: 20px;
    line-height: 20px;
    background-color: red;
    color: #fff;
    border-radius: 14px;
    text-align: center;
}

.el-button--large {
    width: 150px;
    margin: 0 4%;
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
.last{
    margin: 5% 0;
    text-align: center;
    img{
        width: 300px;
        height: auto;
        margin-bottom: 2%;
    }
}
</style>