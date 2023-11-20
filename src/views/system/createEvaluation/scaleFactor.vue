<template>
	<div>
		<el-form :model="searchForm" ref="searchFormRef" :inline="true"  label-width="68px">
			<el-form-item   prop="name">
				<el-input v-model="searchForm.factor" placeholder="请输入因子名称" clearable  style="width: 200px;" @keyup.enter="handleQuery"/>
				<el-input v-model="searchForm.scaleid" placeholder="" clearable  style="width: 200px;display: none;"/>
			</el-form-item>
			<el-form-item>
				<div>
					<el-button type="primary"   icon="Search" @click="handleQuery">搜索</el-button>
					<el-button icon="refresh"   @click="resetQuery">重置</el-button>
				</div>
			</el-form-item>
		</el-form>
		
		 <el-table :data="tableData" style="width: 100%" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="50" align="center" />
		    <el-table-column prop="factor" label="因子名称"   align="center"></el-table-column>
		    <el-table-column prop="includenumber" label="包含题目(all指的全部题目)"  align="center"></el-table-column>
			<el-table-column prop="sort" label="序号"  align="center"></el-table-column>
			
		  </el-table>
		  <pagination
		     v-show="total > 0"
		     :total="total"
		     v-model:page="searchForm.pageNum"
		     v-model:limit="searchForm.pageSize"
		     @pagination="getList"
		  />
	
		
	</div>
</template>

<script setup>
	import { getToken } from "@/utils/auth";
	import {getFactorList, addFactor, factorUpdate, factorDelete} from "@/api/system/scale";
	const { proxy } = getCurrentInstance();
	const props = defineProps({
	   rowId: {
	     type: String,
	     default: null
	   }
	});
	const loading=ref(false)
	const upload = reactive({
	  // 是否显示弹出层（用户导入）
	  open: false,
	  // 弹出层标题（用户导入）
	  title: "",
	  // 是否禁用上传
	  isUploading: false,
	  // 是否更新已经存在的用户数据
	  updateSupport: 0,
	  // 设置上传的请求头部
	  headers: { Authorization: "Bearer " + getToken() },
	  // 上传的地址
	  url: import.meta.env.VITE_APP_BASE_API + "/system/factor/importData"
	});
	const outerVisible=ref(false)
	const fileList = ref([])
	const title=ref("")
	const open=ref(false)
	const total = ref(0); 
	const searchForm=ref({
		pageNum: 1,
		pageSize: 10,
	  factor: '',
	  scaleid:''
	})
	const addForm=ref({
		id: undefined,
		scaleid:undefined,
		factor: undefined,
		includenumber: undefined,
		sort:undefined,
		istotalscore:undefined 
	})
	const rules={
		factor: [{ required: true, message: "因子名称不能为空", trigger: "blur" }],
		includenumber: [{ required: true, message: "包含题目不能为空", trigger: "blur" }],
	}
	const ids=ref([])
	const single = ref(true);
	const multiple = ref(true);
	const tableData=ref([])
	//watchEffect(() => {
	function getList(){
		searchForm.value.scaleid=props.rowId;
		getFactorList(searchForm.value).then(res=>{
			tableData.value=res.rows;
			total.value=res.total;
		})
	}
	 getList()
	//})
	//获取列表数据
	/** 表单重置 */
	function reset() {
	  addForm.value = {
	    id: undefined,
		scaleid:undefined,
	   factor: undefined,
	   includenumber: undefined,
	   sort:undefined,
	   istotalscore:undefined
	  };
	  proxy.resetForm("formRef");
	}
	//条件搜索
	function handleQuery(){
		searchForm.value.pageNum = 1;
		getList();
	}
	//重置事件
	function resetQuery(){
		searchForm.value.factor=''
		proxy.resetForm("searchFormRef");
		getList();
	}
	//添加事件
	function addFun(){
		 reset();
		title.value="添加量表因子"
		open.value=true;
	}
	//批量删除事件
	function BatchDeleteFun(){
		
		const ids_=ids.value
		console.log(ids,"1232")
		if(!ids.value.length){
				proxy.$modal.msgError("请选择删除项");
		}else{
			proxy.$modal.confirm('是否确认删除选择的量表因子？').then(function() {
				return subjectDelete(ids_);
			}).then(() => {
				getList();
				proxy.$modal.msgSuccess("删除成功");
			}).catch(() => {});
		}
	
	}
	/** 选择条数  */
	function handleSelectionChange(selection) {
	  ids.value = selection.map(item => item.id);
	  single.value = selection.length != 1;
	  multiple.value = !selection.length;
	};
	/** 取消按钮 */
	function cancelfun() {
	  open.value = false;
	  reset();
	}
	/* 表格修改事件 */
	function handleUpdate(e){
		title.value="修改量表因子"
		 open.value = true;
		 addForm.value=e
	}
	/* 表格删除事件 */
	function handleDelete(e){
		const id= e.id
		proxy.$modal.confirm('是否确认删除该量表因子？').then(function() {
			return factorDelete(id);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}
	/* 批量导入事件 */
	function BatchImportFun(){
		outerVisible.value=true;
		
	}
	/* 下载模板 */
	function downLoadFun(){
		proxy.download("system/factor/importTemplate", {
		}, `量表因子和表达式上传模板-${new Date().getTime()}.xlsx`);
	}
	/* 导入因子事件 */
	function importFun(){
		 proxy.$refs["uploadRef"].submit();
	}
	/* 提交事件 */
	function submitForm(){
		addForm.value.scaleid=props.rowId;
		proxy.$refs['formRef'].validate(valid=>{
			if(valid){
				if(addForm.value.id){
					factorUpdate(addForm.value).then(res=>{
						proxy.$modal.msgSuccess("修改成功")
						open.value=false;
						getList()
					})
				}else{
					addFactor(addForm.value).then(res=>{
						proxy.$modal.msgSuccess("新增成功")
						open.value=false;
						getList()
					})
				}
			}
		})
	}
	/**文件上传中处理 */
	const handleFileUploadProgress = (event, file, fileList) => {
	  upload.isUploading = true;
	};
	/** 文件上传成功处理 */
	const handleFileSuccess = (response, file, fileList) => {
	  upload.open = false;
	  upload.isUploading = false;
	  proxy.$refs["uploadRef"].handleRemove(file);
	  proxy.$alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + "</div>", "导入结果", { dangerouslyUseHTMLString: true });
	  getList();
	};
</script>

<style>
	.tipsTitle{
		font-size: 16px;
	}
	.tipsText{
		font-size: 15px;
		padding: 5px 0;
	}
</style>