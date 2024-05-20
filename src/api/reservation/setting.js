/*
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-24 13:50:26
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-04-25 09:03:57
 * @FilePath: \daotu-cloud-vue3\src\api\reservation\seeting.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询失约人员
export function getBlackList(){
    return request({
        url:'/system/appointments/getBlackList',
        method:'get'    
    })
}

// 移除失约人员 appointments/deleteBlackByUserId/{userId}    
export function deleteBlackByUserId(userId){
    return request({
        url:`/system/appointments/deleteBlackByUserId/${userId}`,
        method:'delete'    
    })
}

// 编辑须知
export function setting(data){
    return request({
        url:'/system/setting',
        method:'put',
        data:data    
    })
}
// 获取设置页面详细信息/setting/getInfo  get
export function getInfo(){
    return request({
        url:'/system/setting/getInfo',
        method:'get'    
    })
}
