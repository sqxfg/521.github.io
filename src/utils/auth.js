import Cookies from 'js-cookie'

const TokenKey = 'Admin-Token'

const ExpiresInKey = 'Admin-Expires-In'
const tenantNameKey="tenantNameKey"

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function removeToken() {
  return Cookies.remove(TokenKey)
}

export function getTenantName() {
  return Cookies.get(tenantNameKey)
}

export function setTenantName(tenantName) {
  return Cookies.set(tenantNameKey, tenantName)
}

export function removeTenantName() {
  return Cookies.remove(tenantNameKey)
}


export function getExpiresIn() {
  return Cookies.get(ExpiresInKey) || -1
}

export function setExpiresIn(time) {
  return Cookies.set(ExpiresInKey, time)
}

export function removeExpiresIn() {
  return Cookies.remove(ExpiresInKey)
}
//存取 路由
export function setMenuRoute(tokenKey, token){
	 return localStorage.setItem(tokenKey, JSON.stringify(token))
}
export function getMenuRoute(tokenKey){
	 return localStorage.getItem(tokenKey)
}
export function removeMenuRoute(tokenKey){
	 return localStorage.removeItem(tokenKey)
}
export function setMenuStatus(tokenKey, token){
	 return localStorage.setItem(tokenKey, token)
}
export function getMenuStatus(tokenKey){
	 return localStorage.getItem(tokenKey)
}
export function removeMenuStatus(tokenKey){
	 return localStorage.removeItem(tokenKey)
}
//公共缓存
export function setStorage(tokenKey, token){
	 return localStorage.setItem(tokenKey, token)
}
export function getStorage(tokenKey){
	 return localStorage.getItem(tokenKey)
}
export function removeStorage(tokenKey){
	 return localStorage.removeItem(tokenKey)
}