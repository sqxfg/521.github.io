/*
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-17 09:40:31
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-04-18 16:11:42
 * @FilePath: \daotu-cloud-vue3\src\api\system\reservation.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 时间模版
import request from '@/utils/request'

// 添加时间模版
export function addModel(data) {
    return request({
      url: '/system/model',
      method: 'post',
      data: data
    })
}

// 生成时间模版
export function getSchedulingInformation(data) {
  return request({
    url: '/system/model/getSchedulingInformation',
    method: 'post',
    data: data
  })
}

// 查询时间模版
export function getModelList(query){
  return request({
    url:'/system/model/list',
    method:'get',
    params:query
  })
}

// 禁用启用模版
export function editStatus(data){
  return request({
    url:'/system/model/status',
    method:'put',
    data:data
  })
}

// 编辑模版后保存
export function saveTemplate(data){
  return request({
    url:'/system/model',
    method:'put',
    data:data
  })
}