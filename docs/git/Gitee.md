# Gitee

**国内的 Git 代码托管平台，对标 GitHub**，由 OSCHINA（开源中国）开发运营，官网：[gitee.com](https://gitee.com/)

> 一句话区分： **Git** = 本地版本控制软件（装在电脑上） **Gitee / GitHub** = 云端网站，用来存放、同步、协作管理代码仓库

### ✅ 核心功能

1. **代码版本托管**：保存代码历史，随时回退版本；支持公开开源仓库、私有仓库。
2. **团队协同**：多人一起开发、代码评审、分支管理、提交记录查看。
3. **配套工具**：在线文档、任务看板、代码扫描、CI/CD 自动部署、云端 IDE 等 DevOps 能力。
4. **私有化部署**：企业可以部署在自己内网，适合政企对代码安全、国产化有要求的场景Gitee。

### 📌 特点

- ✅ **国内服务器，访问速度快，中文界面**，GitHub 国内访问不稳定时最常用替代平台
- ✅ 个人基础功能免费（私有仓库有免费额度），企业高级版收费
- ✅ 大量国内开源项目托管在这里，也是学生、开发者常用的代码备份平台

### 🧩 常见用途

- 个人：代码备份、练手项目、作品集
- 学生：课程作业、毕业设计代码托管
- 团队 / 企业：内部项目协作、开源项目发布

## 注册

1. 打开 [gitee.com](https://gitee.com/)

2. 点击注册

 <img src="https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/13/70100_reg.png" alt="reg" style="zoom:80%;" />

3. 上传头像后一路下一步直到进入到工作台

![图片](/2026-09-19/20/19524_image-20260919205318775.png)

4. 鼠标移动到头像上，点击账号设置

![image-20260919210136387](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/20522_image-20260919210136387.png)

5. 绑定第三方账号，任选一个即可

    ![](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/67381_image-20260919210321684.png)

6. 设置邮箱

    ![image-20260919210639769](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/37583_image-20260919210639769.png)

![image-20260919210822306](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/31324_image-20260919210822306.png)

![image-20260919210849282](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/92485_image-20260919210849282.png)

![image-20260919211002371](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/98136_image-20260919211002371.png)

![image-20260919211120299](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/38916_image-20260919211120299.png)

![image-20260919211245396](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/50473_image-20260919211245396.png)

Gitee注册成功之后，点击进入个人主页

![image-20261226222445374](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/22/64271_image-20261226222445374.png)

进入个人主页后，将地址栏个人主页地址复制粘贴到老师提供的在线Excel地址相应地方

![image-20261226222642474](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/22/66041_image-20261226222642474.png)

7. 创建仓库

![image-20260919211437807](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/34152_image-20260919211437807.png)

![image-20260919211726765](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/19909_image-20260919211726765.png)

![image-20260919211757662](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/74816_image-20260919211757662.png)

8. 添加协作开发者，需要共同开发者提供Gitee协作账号

![image-20260919212103765](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/8364_image-20260919212103765.png)

![image-20260919212144256](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/97417_image-20260919212144256.png)

![image-20260919212209023](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/53666_image-20260919212209023.png)

![image-20260919212505405](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/39090_image-20260919212505405.png)

![image-20260919212736700](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/6597_image-20260919212736700.png)

![image-20260919212804584](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-19/21/8570_image-20260919212804584.png)

9. 个人仓库地址

    ![image-20260920204157498](https://raw.gitcode.com/loveagri/pic/raw/main/2026-09-20/20/87396_image-20260920204157498.png)



#### 简易的命令行入门教程:

[Git学习教程](https://www.runoob.com/git/git-basic-operations.html)

Git 全局设置:

```sh
# 安装软件后仅执行一次
git config --global user.name "班级+姓名"
git config --global user.email "邮箱"
```

创建 git 仓库:

```shell
# 初始化仓库后首次提交
git init # 初始化仓库
git add . # 将代码从工作区提价到暂存区
git commit -m "备注信息" # 将代码从暂存区提交到本地仓库
git remote add origin https://gitee.com/用户名/仓库.git  #第一次提交执行，关联仓库
git push -u origin master # 第一次从本地仓库向远端仓库推送
```

已有仓库

```sh
cd existing_git_repo
git remote add origin https://gitee.com/用户名/仓库.git #第一次提交执行，关联仓库
git push -u origin master # 第一次从本地仓库向远端仓库推送
```

第二次及以后提交后直接推送

```sh
git add . # 将代码从工作区提价到暂存区
git commit -m "备注信息" # 将代码从暂存区提交到本地仓库
git push # 直接推送到远端
```

从远端仓库克隆代码

```sh
git clone https://gitee.com/用户名/仓库.git
```

#### 授权验证

使用 HTTPS 协议时，命令行会出现如下账号密码验证步骤。基于安全考虑，Gitee 建议[ 配置并使用私人令牌 ](https://gitee.com/profile/personal_access_tokens)替代登录密码进行克隆、推送等操作

Username for 'https://gitee.com': 用户名

Password for 'https://用户名@gitee.com': 私人令牌或者密码（命令行输入密码时不显示）
