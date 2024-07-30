/*
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-06-24 11:23:41
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-06-25 14:13:39
 * @FilePath: \daotu-cloud-vue3\src\api\system\touristAppointRecords.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'


// 系统管理员查询预约记录列表
export function touristRecords(searchValue) {
  return request({
    url: '/system/records/list?searchValue='+searchValue,
    method: 'get'
  })
}
  
// 预约咨询列表查看详情
export function touristRecordsDetail(id) {
  return request({
    url: `/system/records/${id}`,
    method: 'get'
  })
}

// 获取咨询师列表
export function getConsultList() {
  return request({
    url: '/system/consultant/public/list',
    method: 'get'
  })
}


// 预约咨询处理
export function handleConsult(data) {
  return request({
    url: '/system/records',
    method: 'put',
    data:data
  })
}