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
            <el-form-item prop="type">
                <el-select placeholder="请选择审核状态" v-model="queryParams.status">
                    <el-option v-for="(item, index) in proList" :key="index" :label="item.name" :value="item.id" />
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="search">搜索</el-button>
                <el-button icon="refresh" @click="reset">重置</el-button>
            </el-form-item>
        </el-form>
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
						<el-button size="small" type="primary" link v-if="scope.row.status == 0" @click="lookDetail1(scope.row)">
							审核
						</el-button>
                        <el-button size="small" type="primary" link @click="lookDetail2(scope.row)">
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
import {reviewList} from '@/api/activity'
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
            proList:[
                {name:'待审核',id:0},
                {name:'审核通过',id:1},
                {name:'审核拒绝',id:2},
            ],
            loading: false,
            queryParams: {
                name:'',
                queryTime: "",
                type: '',
                status:'',
                pageNum:1,
                pageSize:10,
            },
            tableData:[],
            total:0
        }
    },
    mounted(){
        this.getData()
    },
    methods: {
        lookDetail1(row){
            this.$router.push({
                path:'proDetail',
                query:{
                    id:row.id,
                    check:true
                }
            })
        },
        lookDetail2(row){
            this.$router.push({
                path:'proDetail',
                query:{
                    id:row.id,
                }
            })
        },
        getData() {
            reviewList(this.queryParams).then(res => {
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
                status:'',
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