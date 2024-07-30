/*
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-06-25 14:14:16
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-06-25 16:15:56
 * @FilePath: \daotu-cloud-vue3\src\api\system\consultUnit.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'


// 咨询单位列表
export function unitList(status) {
  return request({
    url: `/system/units/list?status=${status}`,
    method: 'get'
  })
}

// 处理咨询单位
export function handleUnits(data) {
  return request({
    url: '/system/units',
    method: 'put',
    data:data
  })
}
