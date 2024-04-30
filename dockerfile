# 基础镜像
FROM registry.cn-hangzhou.aliyuncs.com/daotu-psyoa/psyoa:nginx


# 创建目录
RUN mkdir -p /home/daotu/projects/daotu-ui
#复制打包完成的文件
COPY ./dist /home/daotu/projects/daotu-ui
COPY ./UAO68G684D.txt /home/daotu/projects/daotu-ui
# 指定路径
WORKDIR /home/daotu/projects/daotu-ui/
# 复制conf文件到路径
COPY ./nginx.conf /etc/nginx/nginx.conf

