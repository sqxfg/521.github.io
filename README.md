# Daotu-Cloud-Vue3



## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

## Add your files

- [ ] [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
- [ ] [Add files using the command line](https://docs.gitlab.com/ee/gitlab-basics/add-file.html#add-a-file-using-the-command-line) or push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin http://192.168.10.167:9000/yanfa/daotu-cloud-vue3.git
git branch -M main
git push -uf origin main
```

## Integrate with your tools

- [ ] [Set up project integrations](http://192.168.10.167:9000/yanfa/daotu-cloud-vue3/-/settings/integrations)

## 测试地址访问
-公司内网访问
需要配置hosts文件完成本地dns映射
windows路径:C:\Windows\System32\drivers\etc
将下面内容写入hosts最后一行
``
192.168.60.103 test.psyoa.cn
``
cmd中运行,刷新dns缓存
``
ipconfig /flushdns 
``
浏览器访问地址:http://test.psyoa.cn/

##小程序访问
后端接口地址http://test.psyoa.cn/
注意小程序需要用流量访问,公司内网访问会出现接口异常502

## 2024.4.30更新
因为小程序需要外网访问,现在不需要设置本地dns解析也可以直接访问测试环境地址
``
浏览器访问地址:http://test.psyoa.cn/
``
## 2024.5.29更新
测试环境和生产环境区分,在同一个env目录下,分别为qatest和production
构建的镜像区分,镜像名区分,imagess-nginx域名区分
## 2025.11.7更新
增加https访问 https://test.psyoa.cn/
增加快乐星球h5 https://test.psyoa.cn/happy/
