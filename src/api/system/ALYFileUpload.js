import request from '@/utils/request'
//阿里云上传音视频
export function getVideoUploadAuth(query) {
  return request({
    url: '/file/createUploadVideo',
    method: 'post',
    params: query
  })
}
//本地上传图片
export function locationFileUpload(data){
	return request({
		url:'file/upload',
		method:'post',
		params:data
	})
}