import request from '@/utils/request'
// 企业名片
export function getWXQrCode() {
  return request({
    url: '/system/wxacode/getQrCode',
    method: 'get',
	responseType: "blob",
  })
}
// /system/wxacode/getQrCodeBase64 小程序专用 /system/user/getUserOrgInfoByUserId
//获取二维码链接
export function getWXShareLink(data) {
  return request({
    url: '/system/wxacode/getShareLink',
    method: 'get',
    data: data
  })
}

