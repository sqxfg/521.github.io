import request from '@/utils/request'
// 心理信息列表
export function getPsychologicalList(query) {
    return request({
        url: '/system/OrgEquipmentMailbox/list',
        method: 'get',
        params: query
    })
}
// 心理信箱回复
export function psychologicalReply(data) {
    return request({
        url: '/system/OrgEquipmentMailbox/reply',
        method: 'put',
        data: data
    })
}
// 公开撤销公开
export function publicCancel(data) {
    return request({
        url: '/system/OrgEquipmentMailbox/setDisclosure',
        method: 'put',
        data: data
    })
}