#回滚到上一个版本,使用k8s的版本回滚机制
kubectl rollout undo deployment nginx -n default
#kubectl rollout history deployment -n default
#查看可以回滚的版本
kubectl rollout history deployment.apps/nginx -n default
#回滚到指定版本，手动执行
#kubectl rollout undo deployment nginx -n default --to-revision=1
