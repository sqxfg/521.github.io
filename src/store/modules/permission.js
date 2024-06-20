import auth from '@/plugins/auth'
import router, {
	constantRoutes,
	dynamicRoutes
} from '@/router'
import {
	getRouters,
	getRoutersParam
} from '@/api/menu'
import Layout from '@/layout/index'
import ParentView from '@/components/ParentView'
import InnerLink from '@/layout/components/InnerLink'
import {
	setMenuRoute,
	setMenuStatus,
	getMenuRoute,
	removeMenuRoute,
	getMenuStatus,
	setStorage,
	getStorage,
	removeStorage
} from "@/utils/auth"

// 匹配views里面所有的.vue文件
const modules = import.meta.glob('./../../views/**/*.vue')

const usePermissionStore = defineStore(
	'permission', {
		state: () => ({
			routes: [],
			addRoutes: [],
			defaultRoutes: [],
			topbarRouters: [],
			sidebarRouters: [],
			pageSidebarRouters: JSON.parse(getMenuRoute("menuRoute")) || []
		}),
		actions: {
			setRoutes(routes) {
				this.addRoutes = routes
				this.routes = constantRoutes.concat(routes)
			},
			setDefaultRoutes(routes) {
				this.defaultRoutes = constantRoutes.concat(routes)
			},
			setTopbarRoutes(routes) {
				this.topbarRouters = routes
			},
			setSidebarRouters(routes) {
				this.sidebarRouters = routes
			},
			setPageSidebarRouters(routes) {
				this.pageSidebarRouters = routes
			},
			getRoutersParamFun(roles) {
				// return new Promise(resolve => {
				// 向后端请求路由数据
				if (roles.menuId) {
					setTimeout(res => {


						getRoutersParam(roles).then(res => {
							const sdata = JSON.parse(JSON.stringify(res.data))
							sdata.forEach((item, index) => {
								if (item.children && item.children.length) {
									item.children.forEach((el, i) => {
										//判断该登陆单位是否有 附属单位管理 菜单权限
										if (el.menuId ==
											'10979a6763bb4bdabc05f9552ae7f1d8' &&
											getStorage(
												'subordinateLimitation') == '1'
										) {
											el.hidden = true
										}
									})
								}
							})
							setMenuRoute('menuRoute', sdata)
							const rdata = JSON.parse(JSON.stringify(res.data))
							const defaultData = JSON.parse(JSON.stringify(res.data))
							const pageSidebarRouters = filterAsyncRouter(sdata)
							const defaultRoutes = filterAsyncRouter(defaultData)
							const asyncRoutes = filterDynamicRoutes(dynamicRoutes)
							asyncRoutes.forEach(route => {
								router.addRoute(route)
							})
							this.setPageSidebarRouters(pageSidebarRouters)

							this.pageSidebarRouters = JSON.parse(getMenuRoute("menuRoute"))
							this.setDefaultRoutes(pageSidebarRouters)

							if (res.data && res.data.length) {
								setMenuStatus('MenuStatus', true)
								setStorage("menuId", roles.menuId)
							} else {
								setMenuStatus('MenuStatus', false)
								//removeMenuRoute("menuRoute");
								//removeStorage("menuId")

							}
						})
					}, 1000)
				} else {
					setMenuStatus('MenuStatus', false)
					setMenuRoute('menuRoute', [])
				}
				//})
			},
			generateRoutes(roles) {
				return new Promise(resolve => {
					// 向后端请求路由数据
					getRouters(roles).then(res => {
						const sdata = JSON.parse(JSON.stringify(res.data))
						const rdata = JSON.parse(JSON.stringify(res.data))
						const defaultData = JSON.parse(JSON.stringify(res.data))
						const sidebarRoutes = filterAsyncRouter(sdata)
						sdata.forEach((item, index) => {
							if (item.children && item.children.length) {
								item.children.forEach((el, i) => {
									//判断该登陆单位是否有 附属单位管理 菜单权限
									if (el.menuId ==
										'10979a6763bb4bdabc05f9552ae7f1d8' &&
										getStorage('subordinateLimitation') == '1'
									) {
										el.hidden = true

									}
									if (i == 0) {
										item.redirect = '/' + el.path;
									}
									if (el.path.indexOf('http://') !== -1 || el.path
										.indexOf('https://') !== -1) {
										el.pathTo = el.path;
									} else {
										el.pathTo = item.path + '/' + el.path;

									}
									if (el.children && el.children.length) {
										el.children.forEach((elc, ic) => {
											if (elc.path.indexOf(
													'http://') !== -1 || elc
												.path.indexOf(
													'https://') !== -1) {
												elc.pathTo = elc.path;
											} else {
												elc.pathTo = item.path +
													'/' + el.path + '/' +
													elc.path;

											}
										})
										el.pathTo = item.path + '/' + el.path +
											'/' + el.children[0].path;
									}
								})
							}
						})
						const rewriteRoutes = filterAsyncRouter(rdata, false, true)
						const defaultRoutes = filterAsyncRouter(defaultData)
						const asyncRoutes = filterDynamicRoutes(dynamicRoutes)
						asyncRoutes.forEach(route => {
							router.addRoute(route)
						})
						this.setRoutes(rewriteRoutes)
						// 导航展示去除首页
						const newRouter = constantRoutes.filter(item => item.name != "homePage")

						this.setSidebarRouters(newRouter.concat(sidebarRoutes))
						this.setDefaultRoutes(sidebarRoutes)
						this.setTopbarRoutes(defaultRoutes)
						resolve(rewriteRoutes)
					})
				})
			}
		}
	})

// 遍历后台传来的路由字符串，转换为组件对象
function filterAsyncRouter(asyncRouterMap, lastRouter = false, type = false) {
	return asyncRouterMap.filter(route => {
		if (type && route.children) {
			route.children = filterChildren(route.children)
		}
		if (route.component) {
			// Layout ParentView 组件特殊处理
			if (route.component === 'Layout') {
				route.component = Layout
			} else if (route.component === 'ParentView') {
				route.component = ParentView
			} else if (route.component === 'InnerLink') {
				route.component = InnerLink
			} else {
				route.component = loadView(route.component)
			}
		}
		if (route.children != null && route.children && route.children.length) {
			route.children = filterAsyncRouter(route.children, route, type)
		} else {
			delete route['children']
			delete route['redirect']
		}
		return true
	})
}

function filterChildren(childrenMap, lastRouter = false) {
	var children = []
	childrenMap.forEach((el, index) => {
		if (el.children && el.children.length) {
			if (el.component === 'ParentView' && !lastRouter) {
				el.children.forEach(c => {
					c.path = el.path + '/' + c.path
					if (c.children && c.children.length) {

						children = children.concat(filterChildren(c.children, c))
						return
					}
					children.push(c)
				})
				return
			}
		}
		if (lastRouter) {
			el.path = lastRouter.path + '/' + el.path
		}
		children = children.concat(el)
	})
	return children
}

// 动态路由遍历，验证是否具备权限
export function filterDynamicRoutes(routes) {
	const res = []
	routes.forEach(route => {
		if (route.permissions) {
			if (auth.hasPermiOr(route.permissions)) {
				res.push(route)
			}
		} else if (route.roles) {
			if (auth.hasRoleOr(route.roles)) {
				res.push(route)
			}
		}
	})
	return res
}

export const loadView = (view) => {
	let res;
	for (const path in modules) {
		const dir = path.split('views/')[1].split('.vue')[0];
		if (dir === view) {
			res = () => modules[path]();
		}
	}
	return res;
}

export default usePermissionStore