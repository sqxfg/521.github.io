<template>
    <div class="backView">
        <backTop backTitle="活动情况"></backTop>
        <div class="app-container backfroundNone" style="position: relative;">
            <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
                <el-form-item prop="userName">
                    <el-input v-model="queryParams.name" placeholder="请输入姓名" class="_input" />
                </el-form-item>
                <el-form-item prop="strId">
                    <el-cascader :options="treeList" ref="cascader" @change="changeStr"
                        :props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable placeholder="请选择组织"
                        v-model="queryParams.strId1"></el-cascader>
                </el-form-item>
                <el-form-item prop="type">
                    <el-select placeholder="请选择性别" v-model="queryParams.sex">
                        <el-option v-for="(item, index) in sexList" :key="index" :label="item.name" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="createdTime">
                    <el-date-picker v-model="queryParams.time" placeholder="请选择创建时间" 
                        type="date" 
                        format="YYYY-MM-DD"
                        date-format="YYYY/MM/DD"
                        value-format="YYYY-MM-DD" align="right">
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="Search" @click="search">搜索</el-button>
                    <el-button icon="refresh" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
            <el-row :gutter="10" class="mb8">
                <el-col :span="1.5">
                    <el-button class="_btn" plain type="primary" @click="downloadList">导出名单</el-button>
                </el-col>
            </el-row>
            <div>
                <el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id" border
                    @select="selectVal" @select-all="getSelectAllVal">
                    <template #empty>
                        <div class="empty-box">
                            <img class="noDataImage" src="@/assets/images/noData.png" alt="">
                            <p class='noData'>暂无数据~</p>
                        </div>
                    </template>
                    <el-table-column type="selection" width="55" reserve-selection />
                    <el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip width="100" />
                    <el-table-column prop="name" label="参与人" show-overflow-tooltip />
                    <el-table-column prop="nickName" label="账号" show-overflow-tooltip />
                    <el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
                    <el-table-column prop="sexStr" label="性别" show-overflow-tooltip width="200" >
                        <template #default="scope">
                            <span v-if="scope.row.sex=='0'">男</span>
                            <span v-if="scope.row.sex=='1'">女</span>
                            <span v-if="scope.row.sex=='2'">未知</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="visTypeLabel" label="人员类型" show-overflow-tooltip />
                    <el-table-column prop="submitFlag" label="提交资料" show-overflow-tooltip >
                        <template #default="scope">
                            <div>
                                {{ scope.row.submitFlag == 0 ? '已报名' : '已提交' }}
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="createTime" label="报名时间" show-overflow-tooltip width="200" />
                    <el-table-column label="操作" width="250">
                        <template #default="scope">
                            <el-button size="small" type="primary" link @click="lookDetail(scope.row)">
                                查看
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getData" />
            </div>
        </div>
    </div>
</template>

<script>
import {getStorage} from "@/utils/auth"
import { getStructure } from '@/api/system/structure'
import { getACtivityPer,getPersonnelDetail,batchExport } from '@/api/activity'
export default {
    data() {
        return {
            typeList:[],
            sexList:[
                {name:'男',id:'0'},
                {name:'女',id:'1'},
            ],
            loading: false,
            treeList: [],
            queryParams: {
                name:'',
                time: "",
                sex: '',
                pageNum:1,
                pageSize:10,
                strId:'',
                strId1:'',
                activityId:this.$route.query.id,
            },
            tableData:[],
            total:0,
            tableCheckedVal:[]
        }
    },
    mounted(){
        this.getTree()
        this.getData()
    },
    methods: {
        lookDetail(row){
            this.$router.push({
                path:'peopleDetail',
                query:{
                    id:row.activityId,
                    userId:row.userId
                }
            })
        },
        downloadList(){
            let arr = []
            if (this.tableCheckedVal.length == 0) {
				arr = []
			} else {
				this.tableCheckedVal.forEach(item => {
					arr.push(item.id)
				})
			}
			this.download('/system/activityUser/batchExport', { ids: arr.join(','),activityId:this.$route.query.id }, `活动名单${new Date().getTime()}.xlsx`)
        },
        getData() {
            if(this.queryParams.strId1){
                this.queryParams.strId = this.queryParams.strId1.join(',')
            } else {
                this.queryParams.strId = ''
            }
            getACtivityPer(this.queryParams).then(res => {
                this.tableData = res.rows
                this.total = res.total
            })
        },
        search() {
            this.getData()
        },
        reset() {
            this.queryParams = {
                name:'',
                time: "",
                sex: '',
                pageNum:1,
                pageSize:10,
                strId:'',
                activityId:this.$route.query.id,
            }
            this.getData()
        },
        //单选操作
		selectVal(rows, row) {
            this.tableCheckedVal = rows
		},
		//全选
		getSelectAllVal(val) {
            this.tableCheckedVal = val
		},
        changeStr(e) {
			this.$refs.cascader.togglePopperVisible(false);
		},
        getTree() {
			let data = {};
			data.orgId = getStorage("orgId");
			if ("02" === getStorage("userType")) {
				data.userId = getStorage("userId");
				data.roleId = getStorage("roleId");
			}
			// 过滤掉已毕业、停用的组织
			data.status = "0";
			getStructure(data).then((res) => {
				this.treeList = res.data;
			});
		},
    }
}
</script>