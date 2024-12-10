import request from '@/utils/request'
// 查询物联设备当前状态
export function getEquipmentInfo(query) {
    return request({
        url: '/system/orgEquipment/getEquipmentInfoByOrgId',
        method: 'get',
        params: query
    })
}