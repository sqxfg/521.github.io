import request from '@/utils/request'


// 机构端量表管理左列表
export function orgListScale_left(query) {
    return request({
        url: '/system/scale/listOrg',
        method: 'get',
        params: query
    })
}

// 查询机构心理量表管理列表
export function orgListScale(query) {
    return request({
        url: '/system/scale/scaleTaskList',
        method: 'get',
        params: query
    })
}
// 查询心理量表管理列表
export function listScale(query) {
    return request({
        url: '/system/scale/list',
        method: 'get',
        params: query
    })
}
// 无效测评处理意见
export function addIvalidAdvice(data) {
    return request({
        url: '/system/scale',
        method: 'put',
        data: data
    })
}
// 查寻学生意见
export function getStudenAdvice(query) {
    return request({
        url: '/system/analysis',
        method: 'get',
        params: query
    })
}
// 修改学生意见
export function editStudenAdvice(data) {
    return request({
        url: '/system/analysis',
        method: 'put',
        data: data
    })
}
// 学生意见
export function studenAdvice(data) {
    return request({
        url: '/system/analysis',
        method: 'post',
        data: data
    })
}

// 查询心理量表管理详细
export function getScale(id) {
    return request({
        url: '/system/scale/' + id,
        method: 'get'
    })
}

// 新增心理量表管理
export function addScale(data) {
    return request({
        url: '/system/scale',
        method: 'post',
        data: data
    })
}

// 修改心理量表管理
export function updateScale(data) {
    return request({
        url: '/system/scale',
        method: 'put',
        data: data
    })
}

// 删除心理量表管理
export function delScale(id) {
    return request({
        url: '/system/scale/' + id,
        method: 'delete'
    })
}
//量表标签添加
export function addScaleLabel(data) {
    return request({
        url: '/system/label',
        method: 'post',
        data: data
    })
}
/* 刷新缓存  /scale/refreshCache*/
export function refreshCache() {
    return request({
        url: '/system/scale/refreshCache',
        method: 'delete'
    })
}
//量表绑定提交
export function bindScaleSubmit(data) {
    return request({
        url: '/system/label/addScaleIds',
        method: 'post',
        data: data
    })
}
//自主量表显示隐藏
export function selfScaleUpdate(data) {
    return request({
        url: '/system/scale/selfScaleUpdate',
        method: 'post',
        data: data
    })
}

//获取标签列表
export function getLabelList(query) {
    return request({
        url: '/system/label/selectLabelListPage',
        method: 'get',
        params: query
    })
}
// 查询全部标签
export function getLabelListAll(query) {
    return request({
        url: '/system/label/list',
        method: 'get',
        params: query
    })
}
// 查询分页
export function getScaleList(query) {
    return request({
        url: '/system/label/selectLabelListPage',
        method: 'get',
        params: query
    })
}
//量表标签表格删除事件
export function labelTableDelete(e) {
    return request({
        url: '/system/label/' + e,
        method: 'delete'
    })
}
//量表标签表格 -编辑--事件
export function labelTableUpdate(data1, data2) {
    const data = {
        name: data1.name,
        labelType: data1.labelType,
        remark: data1.remark,
        id: data2
    }
    return request({
        url: '/system/label',
        method: 'put',
        data: data
    })
}
//获取题目列表========
export function getSubjectList(query) {
    return request({
        url: '/system/subject/list',
        method: 'get',
        params: query
    })
}
/* 添加量表题目 */
export function addSubject(data) {
    return request({
        url: '/system/subject',
        method: 'post',
        data: data
    })
}
/* 量表题目 表格修改 */
export function subjectUpdate(data) {
    return request({
        url: '/system/subject',
        method: 'put',
        data: data
    })
}

/* 量表题目  表格删除 */
export function subjectDelete(ids) {
    return request({
        url: '/system/subject/' + ids,
        method: 'delete'

    })
}
/* 量表因子   部分===== */
/* 量表因子列表 */
export function getFactorList(query) {
    return request({
        url: '/system/factor/list',
        method: 'get',
        params: query
    })
}

/* 量表因子添加 */
export function addFactor(data) {
    return request({
        url: '/system/factor',
        method: 'post',
        data: data
    })
}
//* 量表因子删除 */
export function factorDelete(ids) {
    return request({
        url: '/system/factor/' + ids,
        method: 'delete'

    })
}
//* 量表因子修改 */
export function factorUpdate(data) {
    return request({
        url: '/system/factor',
        method: 'put',
        data: data
    })
}
/* 量表因子批量导入模板/factor/importTemplate */
export function factorImportTemplate(ids) {
    return request({
        url: '/system/factor/importTemplate',
        method: 'post'

    })
}
/* 批量导入 */
export function factorImport(ids) {
    return request({
        url: '/system/factor/importData',
        method: 'post'

    })
}
export function selectFactorList(query) {
    return request({
        url: '/system/factor/scaleFactorList',
        method: 'get',
        params: query
    })
}

/* 量表因子   部分结束 */
/* 量表表达式     模块    开始 */
/* 获取量表表达式列表 */
export function getExpressionList(query) {
    return request({
        url: '/system/expression/list',
        method: 'get',
        params: query
    })
}
/* 量表表达式  添加 */
export function addExpression(data) {
    return request({
        url: '/system/expression',
        method: 'post',
        data: data
    })
}
/* 量表表达式  修改 */
export function expressionUpdate(data) {
    return request({
        url: '/system/expression',
        method: 'put',
        data: data
    })
}
/* 量表表达式    删除 */
export function expressionDelete(ids) {
    return request({
        url: '/system/expression/' + ids,
        method: 'delete'

    })
}


/* 量表表达式     模块    结束 */
/* 量表常模信息    模块    开始 */
/* 量表常模信息列表 */
export function getNormList(query) {
    return request({
        url: '/system/norm/list',
        method: 'get',
        params: query
    })
}
/* 量表常模信息添加 */
export function addNorm(data) {
    return request({
        url: '/system/norm',
        method: 'post',
        data: data
    })
}
/* 量表常模信息修改 */
export function normUpdate(data) {
    return request({
        url: '/system/norm',
        method: 'put',
        data: data
    })
}
/* 量表常模信息    删除 */
export function normDelete(ids) {
    return request({
        url: '/system/norm/' + ids,
        method: 'delete'

    })
}
/* 量表常模信息    模块    结束 */
/* 量表预警 分值管理 =================    开始 */
export function getWarningList(query) {
    return request({
        url: '/system/set/list',
        method: 'get',
        params: query
    })
}
/* 量表预警 分值管理  添加 */
export function addWarning(data) {
    return request({
        url: '/system/set',
        method: 'post',
        data: data
    })
}
/* 量表预警 分值管理   修改 */
export function warningUpdate(data) {
    return request({
        url: '/system/set',
        method: 'put',
        data: data
    })
}
/* 量表预警 分值管理     删除 */
export function warningDelete(ids) {
    return request({
        url: '/system/set/' + ids,
        method: 'delete'

    })
}

/* 量表预警 分值管理    结束 */
/*  推荐量表维护  接口   ----------------------------------- 开始  */

/* 推荐量表维护  添加 */
export function addRecommendScale(data) {
    return request({
        url: '/system/recommend',
        method: 'post',
        data: data
    })
}
/* 推荐量表维护 列表 */
export function getRecommendScaleList(query) {
    return request({
        url: '/system/recommend/list',
        method: 'get',
        params: query
    })
}
/* 推荐量表维护  修改 */
export function RecommendScaleUpdate(data) {
    return request({
        url: '/system/recommend',
        method: 'put',
        data: data
    })
}
/* 推荐量表维护  删除 */
export function RecommendScaleRemove(ids) {
    return request({
        url: '/system/recommend/' + ids,
        method: 'delete',
    })
}
//推荐量表维护绑定提交
export function bindRecommendScaleSubmit(data) {
    return request({
        url: '/system/recommend/addScaleIds',
        method: 'post',
        data: data
    })
}

/* 获取数据信心     量表维护 */
export function getRecommendScale(id) {
    return request({
        url: '/system/recommend/' + id,
        method: 'get',
    })
}
/* 量表推荐    绑定量表 获取量表数据 */
export function getRemdBindScaleList(query) {
    return request({
        url: '/system/recommend/scaleDatalisList',
        method: 'get',
        params: query
    })
}
/*  推荐量表维护  接口 ========================================== 结束  */

/*    趣味量表   接口  ==========================================开始 */
export function interesttestList(query) {
    return request({
        url: '/system/interesttest/list',
        method: 'get',
        params: query
    })
}
// 趣味量表添加
export function addInteresttest(data) {
    return request({
        url: '/system/interesttest',
        method: 'post',
        data: data
    })
}
// 趣味量表修改
export function updateInteresttest(data) {
    return request({
        url: '/system/interesttest',
        method: 'put',
        data: data
    })
}
// 趣味量表删除
export function delInteresttest(id) {
    return request({
        url: '/system/interesttest/' + id,
        method: 'delete'
    })
}

/*  趣味量表 题目选项  列表 */
export function getTestTopicList(query) {
    return request({
        url: '/system/interesttest/getTestTopicList',
        method: 'get',
        params: query
    })
}
/* 趣味量表   子选项列表    修改   /interesttest/editInterestingTopic */

export function editInterestingTopic(data) {
    return request({
        url: '/system/interesttest/editInterestingTopic',
        method: 'post',
        data: data
    })
}

/*  答案选项下列表 //interesttest/getTestScoreListNoPage */
export function getTestAnswerSelectList(query) {
    return request({
        url: '/system/interesttest/getTestScoreListNoPage',
        method: 'get',
        params: query
    })
}
/* 查询 题目列表的下拉选 /interesttest/getTestTopicListNoPage */
export function getTestTopicSelectList(query) {
    return request({
        url: '/system/interesttest/getTestTopicListNoPage',
        method: 'get',
        params: query
    })
}
/* 新增趣味量表题目 /interesttest/addInterestingTopic */
export function addInterestingTopic(data) {
    return request({
        url: '/system/interesttest/addInterestingTopic',
        method: 'post',
        data: data
    })
}
/*新增趣味量表-保存结果分析 /interesttest/addTestScore */
export function addTestScore(data) {
    return request({
        url: '/system/interesttest/addTestScore',
        method: 'post',
        data: data
    })
}
/* 删除  趣味测评的题目  和跳题/interesttest/deleteInterestingTopic/{ids} */
export function deleteInterestingTopic(ids) {
    return request({
        url: '/system/interesttest/deleteInterestingTopic/' + ids,
        method: 'delete'
    })
}
/* 跳题   结果管理  获取列表 */
export function getTestScoreList(query) {
    return request({
        url: '/system/interesttest/getTestScoreList',
        method: 'get',
        params: query
    })
}
/* 跳题   结果管理  列表 删除*/
export function deleteTestScore(id) {
    return request({
        url: '/system/interesttest/deleteTestScore/' + id,
        method: 'delete'
    })
}
/*跳题   结果管理  列表 修改 /interesttest/editTestScore */
export function editTestScore(data) {
    return request({
        url: '/system/interesttest/editTestScore',
        method: 'put',
        data: data
    })
}
/* 跳题   修改    获取行数据数据 */
export function getInterestingTopicById(query) {
    return request({
        url: '/system/interesttest/getInterestingTopicById',
        method: 'get',
        params: query
    })
}

/*    趣味量表   接口  ==========================================结束 */