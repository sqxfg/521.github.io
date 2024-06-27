import request from '@/utils/request'
// 选择角色改变token
export function changeToken(data) {
  return request({
    url: '/auth/changeToken',
    method: 'post',
    data: data
  })
}

// 登录方法
export function login(username, phonenumber,password, code, uuid) {
  return request({
    url: '/auth/login',
    headers: {
      isToken: false
    },
    method: 'post',
    data: { username:username,phonenumber:phonenumber, password:password, code:code, uuid, browser:'pc' }
  })
}
//获取验证码
export function getMobileCode(phonenumber){
	return request({
		url:'/system/user/getMobileCode/'+phonenumber,
		headers:{
			isToken:false
		},
		method:'get',
	})
}


// 注册方法
export function register(data) {
  return request({
    url: '/auth/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 刷新方法
export function refreshToken() {
  return request({
    url: '/auth/refresh',
    method: 'post'
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/system/user/getInfo',
    method: 'get'
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/auth/logout',
    method: 'delete'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/code',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}
//滑块后台验证
export function sliderVfcFun(data){
	return  request({
		url:'/auth/slidetest',
		headers: {
		  isToken: false
		},
		method: 'post',
		data:{datainfo:data}
	})
}
//调取机构列表
export function getOrgList(){
	return request({
		url:'/system/user/getOrgListByUserId',
		method:'post'
	})
}