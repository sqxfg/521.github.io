import request from '@/utils/request'
// 客户去查心理机构
export function getOrgNameByLoginName(loginName) {
	return request({
		url: '/system/cooperativeDept/getOrgNameByLoginName?loginName='+loginName,
		method: 'get',
	})
}
// 心理机构去查客户
export function getAllOrgByLoginName(loginName) {
	return request({
		url: '/system/cooperativeDept/getAllOrgByLoginName?loginName='+loginName,
		method: 'get',
	})
}



// 心理机构绑定客户
export function saveBindingClient(data) {
	return request({
		url: '/system/cooperativeDept/saveBindingClient',
		method: 'post',
		data
	})
}

// 心理机构绑定客户分页
export function getBindingUnitList(params) {
	return request({
		url: '/system/cooperativeDept/getBindingUnitList',
		method: 'get',
		params
	})
}
// 根据id查详情
export function getBindingUnitInfo(id) {
	return request({
		url: '/system/cooperativeDept/getBindingUnitInfo?id='+id,
		method: 'get',
		
	})
}



// 审核
export function updateBindingUnit(data) {
	return request({
		url: '/system/cooperativeDept/updateBindingUnit',
		method: 'post',
		data
	})
}


//客户查询所有心里机构
export function getMindOrgList(params) {
	return request({
		url: '/system/cooperativeDept/getMindOrgList',
		method: 'get',
		params
	})
}
//客户绑定心里机构
export function saveBindingMind(data) {
	return request({
		url: '/system/cooperativeDept/saveBindingMind',
		method: 'post',
		data
	})
}

//心里机构自查详情
export function getBindingOrgInfo(id) {
	return request({
		url: '/system/cooperativeDept/getBindingOrgInfo?id='+id,
		method: 'get',

	})
}
//心里机构详情
export function getMindOrgInfos(id) {
	return request({
		url: '/system/cooperativeDept/getMindOrgInfo?orgId='+id,
		method: 'get',

	})
}


//心理机构更新
export function updateMindOrg(data) {
	return request({
		url: '/system/cooperativeDept/updateMindOrg',
		method: 'post',
data
	})
}
//客户删除申请
export function delBindingUnit(id) {
	return request({
		url: '/system/cooperativeDept/delBindingUnit?id='+id,
		method: 'delete',
	})
}



//查询咨询师可关联的机构列表
export function getCounselorOrg() {
	return request({
	  url: '/system/cooperativeDept/getCounselorOrg',
	  method: 'get',
	})
  }
    //转介人员 选择心里机构的下拉

  export function getReferralOrgList() {
	return request({
	  url: '/system/warningReferral/getReferralOrgList',
	  method: 'get',
	})
  }
  //转介人员 选择心里机构

  export function saveReferralUser(data) {
	return request({
	  url: '/system/warningReferral/saveReferralUser',
	  method: 'post',
	  data
	})
  }
  //心里机构  分页查询转介后的人
  export function getOrgReferralUserVoList(params) {
	return request({
	  url: '/system/warningReferral/getOrgReferralUserVoList',
	  method: 'get',
	  params
	})
  }

    //转介人员  一键接受
	export function updateStatus() {
		return request({
		  url: '/system/warningReferral/updateStatus',
		  method: 'get',
		  
		})
	  }
 
    //转介人员  批量指派
	export function updateConsultantId(data) {
		return request({
		  url: '/system/warningReferral/updateConsultantId',
		  method: 'post',
		  data
		})
	  }

	  export function getOrgReferralUserVosConsultantList(params) {
		return request({
		  url: '/system/warningReferral/getOrgReferralUserVosConsultantList',
		  method: 'get',
		  params
		})
	  }



	    //转介人员  单个接受
	export function updateStatusById(id) {
		return request({
		  url: '/system/warningReferral/updateStatusById/'+id,
		  method: 'get',
		
		})
	  }
	    //转介人员 查看详情
		export function getOrgReferralUser(id) {
			return request({
			  url: '/system/warningReferral/getOrgReferralUser/'+id,
			  method: 'get',
			
			})
		  }
		    //转介人员 查看转介信息
			export function getReferralInfo(id) {
				return request({
				  url: '/system/warningReferral/getReferralInfo/'+id,
				  method: 'get',
				
				})
			  }
		  
		    //客户端的转介分页
			export function getReferralUserList(params) {
				return request({
					url: '/system/warningReferral/getReferralUserList',
					method: 'get',
					params
				
				})
			}

						    //客户端的转介分页的撤销
			export function cancelReferral(id) {
				return request({
					url: '/system/warningReferral/cancelReferral/'+id,
					method: 'get',
					
				
				})
			}