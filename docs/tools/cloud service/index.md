# 云服务

## 腾讯云

### 应用服务器远程连接总是自动断开

使用linux系统命令：**vim /etc/ssh/sshd_config**

找到下面两行：

> \#ClientAliveInterval 0
> \#ClientAliveCountMax 3

去掉注释，改成：

> ClientAliveInterval 30
> ClientAliveCountMax 86400 

这两行的意思分别是

1、客户端每隔多少秒向服务发送一个[心跳](https://so.csdn.net/so/search?q=心跳&spm=1001.2101.3001.7020)数据

2、客户端多少秒没有相应，服务器自动断掉连接

然后使用命令：/etc/init.d/ssh restart **，**重启[sshd](https://so.csdn.net/so/search?q=sshd&spm=1001.2101.3001.7020)服务

