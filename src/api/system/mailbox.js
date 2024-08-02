import request from '@/utils/request'
// 心理信息列表
export function getPsychologicalList(query) {
    return request({
        url: '/system/OrgEquipmentMailbox/list',
        method: 'get',
        params: query
    })
}
// 公开信箱列表

// 心理信箱回复
export function psychologicalReply(data) {
    return request({
        url: '/system/OrgEquipmentMailbox/reply',
        method: 'put',
        data: data
    })
}