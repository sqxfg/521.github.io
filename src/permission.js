import router from './router'
import {
    ElMessage
} from 'element-plus'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import {
    getToken
} from '@/utils/auth'
import {
    isHttp
} from '@/utils/validate'
import {
    isRelogin
} from '@/utils/request'
import useUserStore from '@/store/modules/user'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import {
    setStorage,
    getStorage,
    removeStorage
} from "@/utils/auth"
NProgress.configure({
    showSpinner: false
});

const whiteList = ['/login', '/register'];

router.beforeEach((to, from, next) => {
    NProgress.start()
    if (getToken()) {
        to.meta.title && useSettingsStore().setTitle(to.meta.title)
        /* has token*/
        if (to.path === '/login') {
            next({
                path: '/'
            })
            NProgress.done()
        } else {
            if (useUserStore().roles.length === 0) {
                isRelogin.show = true
                // 判断当前用户是否已拉取完user_info信息
                useUserStore().getInfo().then((res) => {
                    const roleData = ref({})
                    let roleId = "";
                    if (res.orgList && res.orgList.length) {
                        roleId = res.orgList[0].roles[0].roleId
                    } else {
                        // 超级管理员和系统管理员的时候
                        roleId = res.user.roles[0].roleId
                    }

                    let OgrId = ""
                    if (res.orgList && res.orgList.length) {
                        OgrId = res.orgList[0].orgId;
                        setStorage("specification", res.orgList[0].specification)
                    } else {
                        // 超级管理员和系统管理员的时候
                        OgrId = res.user.orgId;
                    }

                    setStorage("orgId", OgrId)
                    setStorage("userId", res.user.userId)
                    setStorage("userType", res.user.userType)
                    setStorage("roleId", roleId)
                    setStorage("stage", res.user.org.stage)
                    roleData.value = {
                        orgId: getStorage("orgId"),
                        roleId: getStorage("roleId")
                    }
                    isRelogin.show = false
                    usePermissionStore().generateRoutes(roleData.value).then(accessRoutes => {
                        // 根据roles权限生成可访问的路由表
                        accessRoutes.forEach(route => {
                            if (!isHttp(route.path)) {
                                router.addRoute(route) // 动态添加可访问路由表
                            }
                        })
                        next({
                            ...to,
                            replace: true
                        }) // hack方法 确保addRoutes已完成
                    })

                }).catch(err => {
                    useUserStore().logOut().then(() => {
                        ElMessage.error(err)
                        next({
                            path: '/'
                        })
                    })
                })
                //})

            } else {
                next()
            }
        }
    } else {
        // 没有token
        if (whiteList.indexOf(to.path) !== -1) {
            // 在免登录白名单，直接进入
            next()
        } else {
            next(`/login?redirect=${to.fullPath}`) // 否则全部重定向到登录页
            NProgress.done()
        }
    }
})

router.afterEach(() => {
    if (getStorage("guiding")) {
        removeStorage("guiding");
    }
    NProgress.done()
})