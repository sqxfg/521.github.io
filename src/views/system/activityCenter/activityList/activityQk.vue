<template>
    <div class="app-container" style="position: relative;">
        <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
            <el-form-item prop="userName">
				<el-input v-model="queryParams.name" placeholder="请输入姓名" class="_input" />
			</el-form-item>
            <el-form-item prop="strId">
				<el-cascader :options="treeList" ref="cascader" @change="changeStr"
					:props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable placeholder="请选择组织"
					v-model="queryParams.strId"></el-cascader>
			</el-form-item>
            <el-form-item prop="type">
                <el-select placeholder="请选择性别" v-model="queryParams.type">
                    <el-option v-for="(item, index) in sexList" :key="index" :label="item.name" :value="item.id" />
                </el-select>
            </el-form-item>
            <el-form-item prop="createdTime">
                <el-date-picker v-model="queryParams.createdTime" placeholder="请选择创建时间" type="date" format="YYYY/MM/DD"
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
                <el-table-column prop="name" label="活动名称" show-overflow-tooltip />
                <el-table-column prop="nickName" label="活动类型" show-overflow-tooltip />
                <el-table-column prop="strName" label="创建时间" show-overflow-tooltip width="200" />
                <el-table-column prop="sourceName" label="活动开始时间" show-overflow-tooltip width="200" />
                <el-table-column prop="createTime" label="活动截止时间" show-overflow-tooltip width="200" />
                <el-table-column prop="labelName" label="当前状态" show-overflow-tooltip />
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
</template>

<script>
import {getStorage} from "@/utils/auth"
import { getStructure } from '@/api/system/structure'
export default {
    data() {
        return {
            typeList:[],
            sexList:[
                {name:'男',id:'1'},
                {name:'女',id:'0'},
            ],
            loading: false,
            treeList: [],
            queryParams: {
                name:'',
                createdTime: "",
                type: '',
                pageNum:1,
                pageSize:10,
                strId:''
            },
            tableData:[
                {name:1}
            ],
            total:0
        }
    },
    mounted(){
        this.getTree()
    },
    methods: {
        lookDetail(){
            this.$router.push({
                path:'peopleDetail',
                query:{
                    
                }
            })
        },

        downloadList(){
        },
        getData() {

        },
        search() {
            this.getData()
        },
        reset() {
            this.queryParams = {
                createdTime: "",
                type: ''
            }
            this.getData()
        },
        //单选操作
		selectVal(rows, row) {

		},
		//全选
		getSelectAllVal(val) {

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