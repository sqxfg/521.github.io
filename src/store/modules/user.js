import {
    login,
    logout,
    getInfo,
    getOrgList,
} from '@/api/login'
import {
    getToken,
    setToken,
    removeToken,
    setTenantName,
    removeTenantName,
    setStorage,
    removeStorage,
    getStorage,
} from '@/utils/auth'
import { setConfig } from '@/api/crisis'
import defAva from '@/assets/images/profile.png'

const useUserStore = defineStore(
    'user', {
    state: () => ({
        token: getToken(),
        name: '',
        avatar: '',
        roles: [],
        permissions: [],
        adminStatus: '',
        organInfo: {},
        userDetail: {},
        level:'',  //数据大屏权限  0 无 1 有
    }),
    actions: {
        // 登录
        login(userInfo) {
            const username = userInfo.username.trim()
            const password = userInfo.password
            const code = userInfo.code
            const uuid = userInfo.uuid
            const phonenumber = userInfo.phonenumber
            //{'username':username,'phonenumber':phonenumber, 'password':password, 'code':code, uuid:uuid}
            return new Promise((resolve, reject) => {
                login(username, phonenumber, password, code, uuid).then(res => {
                    let data = res.data
                    // localStorage.setItem("tenantName",data.tenantName)
                    setStorage("tenantName", data.tenantName)
                    setToken(data.access_token)
                    setTenantName(data.tenantName)
                    this.token = data.access_token
                    resolve()
                }).catch(error => {
                    reject(error)
                })
   
            })
        },
        //获取机构列表
        getOrgListFun() {
            return new Promise((resolve, reject) => {
                getOrgList().then(res => {

                    console.log(res,'0000')
                })
            })
        },
        // 获取用户信息
        getInfo() {
            return new Promise((resolve, reject) => {
                getInfo().then(res => {
                    this.level=res.level
                    const user = res.user
                    const avatar = (user.avatar == "" || user.avatar == null) ? defAva : user
                        .avatar;
                    const stage = (user.stage == "" || user.stage == null) ? '' : user.stage;
                    setStorage("userCount", res.userCount)
                    setStorage("visitorCount", res.visitorCount)
                    setStorage("orgNature", user.org.orgNature)
                    // 是否开启游客测评功能 0开启 1关闭
                    setStorage("touristTask", user.org.touristTask)
					// 查询当前机构层级0最顶级
                    setStorage("level", user.org.level)
					// 是否开启次日生成报告0开1关
                    setStorage("reportsLimitation", user.org.reportsLimitation)
					
                    setStorage("stage", stage)
                    // 功能权限
                    setStorage("userObj", JSON.stringify(user.org))
					// 首页弹出 单位信息是否完善 1为完善0未完善
					setStorage("perfectInfoFlag", user.org.perfectInfoFlag)
                    setStorage("userName", user.userName)
                    setStorage("strId", user.strIds)
                    this.userDetail = user
                    if (res.orgList && res.orgList.length) {
                        setStorage("orgName", res.orgList[0].orgName)
                        // 账号生成方式
                        setStorage("specification", res.orgList[0].specification)
                        // 是否开启 附属单位菜单
                        setStorage("subordinateLimitation", res.orgList[0].subordinateLimitation)
                        res.orgList.forEach((item, index) => {
                            if (item.orgId == getStorage("orgId")) {
                                this.organInfo = item;
                            }
                        })
                    } else {
                        removeStorage("orgName")
                    }
                    let roleIds = []; //创建单位所传
					let isAdmin=user.roles[0].roleType 
                    user.roles.forEach((item,index)=> {
                        roleIds.push(item.roleId)
						
                    })
                    setStorage("roleIds", roleIds)
                    setStorage("isAdmin", isAdmin)

                    if (res.roles && res.roles.length > 0) { // 验证返回的roles是否是一个非空数组

                        this.roles = res.roles
                        this.permissions = res.permissions
                    } else {
                        this.roles = ['ROLE_DEFAULT']
                    }
                    this.name = user.userName
                    this.avatar = avatar;
                    this.adminStatus = user.admin
                    resolve(res)
                }).catch(error => {
                    reject(error)
                })
            })
        },
        // 退出系统
        logOut() {
            return new Promise((resolve, reject) => {
                logout(this.token).then(() => {
                    this.token = ''
                    this.roles = []
                    this.permissions = []
                    localStorage.removeItem("roleIds")
                    removeStorage('specification')
                    removeStorage('subordinateLimitation')
					// 人员导入所存储的数据
					/****************/
					removeStorage("visImportData")
					removeStorage("visMsg")
					removeStorage("visActive")
					// ****清除报告详情标识
					removeStorage("showReportIcon")
					removeStorage("showListIcon")
					removeStorage("showOriginalIcon")
					removeStorage("showOptionIcon")
					
					// ****
					
					
					
					/****************/
                    removeToken()
                    removeTenantName()
                    resolve()
                }).catch(error => {
                    reject(error)
                })
            })
        }
    }
})

export default useUserStore