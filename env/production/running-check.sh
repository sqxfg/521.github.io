#! /bin/bash
#pod状态监测脚本，用来在更新前确定已经在运行的pod正常
#在部署服务前运行，如果pod正常运行，则继续部署，如果pod不正常运行，则删除pod在部署

#注意替换pod名称和命名空间名称
pod_name="nginx"
namespace="default"
#yml文件路径
yml_dir="/root/production/daotu-ui/${pod_name}.yml"

running=`kubectl get pods -n ${namespace}|grep ${pod_name}|awk '{print $3}'`> /dev/null 2>&1
if [ "$running" == "Running" ]; then
   echo "continue"
else
  kubectl delete -f $yml_dir > /dev/null 2>&1
  if [ "$?" != 0 ]; then
    echo "continue"
  fi
fi
