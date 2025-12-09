import request from '@/utils/request'

//添加图书
export function addBooks(data) {
  return request({
    url: '/popular/books/add',
    method: 'post',
    data
  })
}

//编辑图书
export function editBooks(data) {
  return request({
    url: '/popular/books/edit',
    method: 'post',
    data
  })
}

//删除图书
export function delBooks(data) {
  return request({
    url: '/popular/books/remove',
    method: 'post',
    data
  })
}

// 图书详情
export function getBooksDetail(data) {
  return request({
    url: '/popular/books/selectById',
    method: 'get',
    params: data
  })
}

// 图书章节列表
export function getNodeList(data) {
  return request({
    url: '/popular/books/selectContentById',
    method: 'get',
    params: data
  })
}

//图书列表
export function getBookList(data) {
  return request({
    url: '/popular/books/pagelist',
    method: 'get',
    params: data
  })
}

//上架、下架
export function launchBooks(data) {
  return request({
    url: '/popular/books/batchSetShelf',
    method: 'post',
    data
  })
}

//管理端启用禁用
export function batchlaunchBooks(data) {
  return request({
    url: '/popular/books/batchActivateDisabled',
    method: 'post',
    data
  })
}

//新增章节
export function addBooksContent(data) {
  return request({
    url: '/popular/books/addContent',
    method: 'post',
    params: data
  })
}

//删除章节
export function delBooksContent(data) {
  return request({
    url: '/popular/books/deleteContent',
    method: 'post',
    params: data
  })
}

//
//编辑章节
export function editBooksContent(data) {
  return request({
    url: '/popular/books/editContent',
    method: 'post',
    data
  })
}

//查询章节
export function getBooksContent(data) {
  return request({
    url: '/popular/books/selectByBookContentId',
    method: 'get',
    params: data
  })
}
