<template>
    <div class="app-container" style="position: relative;">
        <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
            <el-form-item prop="userName">
				<el-input v-model="queryParams.name" placeholder="活动名称" class="_input" />
			</el-form-item>
            <el-form-item prop="type">
                <el-select placeholder="活动类型" v-model="queryParams.type">
                    <el-option v-for="(item, index) in typeList" :key="index" :label="item.name" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item prop="createdTime">
                <el-date-picker v-model="queryParams.queryTime" placeholder="请选择创建时间" 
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
				<el-button class="_btn" plain type="primary" @click="addActivity">创建活动</el-button>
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
                <el-table-column prop="name" label="活动名称" show-overflow-tooltip />
                <el-table-column prop="type" label="活动类型" show-overflow-tooltip >
                    <template #default="scope">
						<div>
							{{ scope.row.type == 0 ? '主题活动' :scope.row.type == 1 ? '专题讲座' : scope.row.type == 2 ? '教研活动' : scope.row.type == 3 ? '宣教活动' : '其他' }}
						</div>
					</template>
                </el-table-column>
                <el-table-column prop="time" label="活动时间" show-overflow-tooltip width="380" />
                <el-table-column prop="status" label="当前状态" show-overflow-tooltip >
                     <template #default="scope">
						<div>
							{{ scope.row.status == 0 ? '待审核' :scope.row.status == 1 ? '已同意' : scope.row.status == 2 ? '已拒绝' : scope.row.status == 3 ? '待发布' :scope.row.status == 4 ? '已发布' : scope.row.status == 5 ? '已撤回' : '已结束' }}
						</div>
					</template>
                </el-table-column>
                <el-table-column prop="createBy" label="创建人" show-overflow-tooltip width="200" />
                <el-table-column prop="createTime" label="创建时间" show-overflow-tooltip width="200" />
                <el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="lookDetail(scope.row)">
							查看
						</el-button>
                        <el-button size="small" type="primary" link @click="edit(scope.row)" v-if="scope.row.status == 5">
							编辑
						</el-button>
                        <el-button size="small" type="primary" link @click="revokeClick(scope.row)" v-if="scope.row.status == 0 && isUserName == scope.row.createBy">
							撤回
						</el-button>
                        <el-button size="small" type="primary" link @click="checkClick(scope.row)" v-if="scope.row.status == 0 && isCheckUser()" >
							审核
						</el-button>
                        <el-button size="small" type="primary" link @click="releaseClick(scope.row)" 
                        v-if="scope.row.status == 3 && (isUserName == scope.row.createBy || (isFBtn && isCheckUser()))">
							发布
						</el-button>
                        <el-button size="small" type="primary" link @click="situationClick(scope.row)">
							活动情况
						</el-button>
					</template>
				</el-table-column>
            </el-table>
            <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getData" />
        </div>
    </div>
</template>

<script>
import {getActivityList,editActivity,getActivityConfig} from '@/api/activity'
import { getStorage } from "@/utils/auth";
export default {
    data() {
        return {
            typeList:[
                {
                    name:'主题活动',
                    value:'0'
                },
                {
                    name:'专题讲座',
                    value:'1'
                },
                {
                    name:'教研活动',
                    value:'2'
                },
                {
                    name:'宣教活动',
                    value:'3'
                },
                {
                    name:'其他',
                    value:'4'
                },
            ],
            loading: false,
            queryParams: {
                name:'',
                queryTime: "",
                type: '',
                pageNum:1,
                pageSize:10,
            },
            tableData:[],
            total:0,
            isUserName:getStorage('userName'),
            setingData:{},
            isFBtn:false
        }
    },
    mounted(){
        this.getData()
        this.getActivityConfig()
    },
    methods: {
        isFb(){
            if(this.setingData.permissionFlag == 1){
                this.isFBtn = true
            } else {
                this.isFBtn = false
            }
        },
        isCheckUser(){
            return this.setingData.sysUserVoList.some( item => item.userId == getStorage('userId'))
        },
        getActivityConfig(){
            let orgId = getStorage('orgId')
            getActivityConfig(orgId).then( res => {
                this.setingData = res.data
                this.isFb()
            })
        },
        lookDetail(row){
            this.$router.push({
                path:'addActivity',
                query:{
                    isShowDetail:true,
                    id:row.id
                }
            })
        },
        addActivity(){
            this.$router.push({
                path:'addActivity',
                query:{
                    isAdd:true
                }
            })
        },
        edit(row){
            this.$router.push({
                path:'addActivity',
                query:{
                    isEdit:true,
                    id:row.id
                }
            })
        },
        checkClick(row){
            this.$router.push({
                path:'addActivity',
                query:{
                    isShowDetail:true,
                    id:row.id,
                    check:true
                }
            })
        },
        revokeClick(row){
            this.$modal.confirm('确定撤回该活动？').then(() => {
                let data = {
                    id:row.id,
                    status:5
                }
                editActivity(data).then(res => {
                    this.getData()
                    this.$message.success('操作成功')
                })
            }).catch(() => {});
        },
        releaseClick(row){
            this.$modal.confirm('确定发布该活动？').then(() => {
                let data = {
                    id:row.id,
                    status:4
                }
                editActivity(data).then(res => {
                    this.getData()
                    this.$message.success('操作成功')
                })
            }).catch(() => {});
        },
        situationClick(row){
            this.$router.push({
                path:'movements',
                query: {
                    id: row.id,
                },
            })
        },
        getData() {
            getActivityList(this.queryParams).then(res => {
                this.tableData = res.rows
                this.total = res.total
            })
        },
        search() {
            this.getData()
        },
        reset() {
            this.queryParams= {
                name:'',
                queryTime: "",
                type: '',
                pageNum:1,
                pageSize:10,
            },
            this.getData()
        },
        //单选操作
		selectVal(rows, row) {

		},
		//全选
		getSelectAllVal(val) {

		},
    }
}
</script>