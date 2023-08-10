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
