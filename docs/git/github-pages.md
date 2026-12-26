# Github Pages

## 注册 GitHub 账号

**第 1** **步　打开注册页面**

在浏览器地址栏输入 https://github.com/signup 回车，首页右上角也有 Sign up 按钮，两个入口进的是同一个页面。

**第 2** **步　依次填写邮箱、密码、用户名**

用户名的规则：只能用字母、数字和单个连字符，不能以连字符开头或结尾，用户名最好是`20**+姓名全拼`，如`2026tangfuhong`。下方的 Your Country/Region 选 China；邮件推送选项（Receive occasional product updates）可以勾也可以不勾，不影响使用。







![image-20261226204550788](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/20/39387_image-20261226204550788.png)



**第 3** **步　完成人机验证**

点 Create account 后会出现一段验证，可能是让你拼图（Visual puzzle），也可能是听音频（Audio puzzle）。按提示做完，再点一次 Create account。

GitHub 会往你填的邮箱发一封带验证码的邮件，把 8 位数字填进输入框，点 Continue，如图3所示。没收到就点 Resend the code 重新发送，或者检查垃圾邮件箱。

提示：用户名注册后仍可以在 Settings → Account 里修改，但改了以后仓库名和网址都要跟着改，等于把后面几节重做一遍。第一次就定好更省事。

## 新建 用户名.github.io 仓库

**第 1** **步　进入新建仓库页面**

登录状态下，点右上角的加号图标「+」，或点自己的头像，在弹出菜单里选 Repositories（或直接选 New repository）

![image-20261226204948171](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/20/1924_image-20261226204948171.png)

**第 2** **步　填写仓库信息**

进入新建页面后，按下面四项来填，界面如图6。

Repository name：填「你的用户名.github.io」，必须一字不差，比如 zhangsan.github.io。填对时名称下方会出现绿色勾和 available 提示。

Description：可留空，也可以写一句「我的个人网站」，不影响后面的操作。

Choose visibility：选 Public。免费账号只有公开仓库能发布网页。

Add README、Add .gitignore、Add license：三项全部不要勾，保持 No README / None / No license。

![image-20261226205538827](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/20/17102_image-20261226205538827.png)







## 生成 Access Token（classic）

Token（访问令牌）是一串代替账号密码的字符。Gitee 推送时不方便拿着你的 GitHub 密码去登录，就改用这个令牌。只要令牌有效，它就能往你的仓库写东西，所以它的保管级别等同于账号密码。

**第 1** **步　进入 Settings**

点右上角头像，在弹出的菜单里选 Settings，如图8左侧所示。

**第 2** **步　找到 Tokens (classic)**

在 Settings 页面左侧栏拉到最底部，点 Developer settings；进入后再在左侧栏点 Personal access tokens，展开选 Tokens (classic)。这个页面顶部有 Generate new token 按钮，如图8所示。或者直接点击`Access Token`地址：https://github.com/settings/tokens/new。



![image-20261226210733271](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/55493_image-20261226210733271.png)

**第 3** **步　填写令牌信息并勾选 repo**

点 Generate new token → Generate new token (classic)，进入配置页，只填三处。

Note：写一个能认出来的名字，例如 gitee-mirror，将来在列表里一眼能找到。

Expiration：有效期，默认 30 天，建议选 90 days 或自定义一个较长日期。到期后令牌自动失效，需要重新生成一次，并把新令牌填回 Gitee。



**第 4** **步　生成并立刻复制**

拉到页面底部点 Generate token。页面顶部会出现一串以 ghp_ 开头的字符，旁边有复制图标。这时候马上复制，存进记事本或密码管理器。离开或刷新这个页面后，令牌就再也看不到，只能重新生成一个。

![image-20261226212438808](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/47442_image-20261226212438808.png)

**第 5** **步　记牢安全规则**

不要把令牌粘贴到代码文件、聊天群、公开文档或截图里，这些地方等于公开。万一怀疑泄露，回到 Tokens (classic) 列表，找到对应条目点 Delete 删除，再生成一个新的，然后回 Gitee 换掉即可。



## 配置镜像，把 Gitee 的代码推到 GitHub



__第1步  进入项目仓库__

进入你的期末项目作业仓库`**[ 2026-front-final-project](https://gitee.com/loveagri/2026-front-final-project)**`，仓库中至少有入口文件 `index.html`



![image-20261226214415136](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/48263_image-20261226214415136.png)

__第2步  打开仓库镜像管理__

在仓库页面点「管理」，左侧菜单选「仓库镜像管理」，再点右上角的「+ 添加镜像」。

![image-20261226214928239](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/78168_image-20261226214928239.png)

![image-20261226215050846](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/37275_image-20261226215050846.png)

**第3步  填写镜像信息**

镜像方向：选 Push，含义是 Gitee → GitHub，也就是从这边推到那边。不要选 Pull，Pull 是反过来把 GitHub 的东西拉回 Gitee。

镜像仓库：下拉列表里选你的 `用户名.github.io`，也就是第 3 节先在 GitHub 上建好的那个空仓库，没建过就选不到。

私人令牌：粘贴第 4 节复制的 ghp_ 开头那串字符，注意前后不要带空格、不要换行、不要漏字符。

然后点「添加」保存。

![image-20261226215257969](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/1180_image-20261226215257969.png)







**第4步 触发第一次推送**

保存成功后，回到镜像列表，点这一行右侧的「更新」按钮手动触发一次；也可以再往 Gitee 仓库里提交一个小改动，提交本身就会触发同步。

两个时间限制要记住：同一个镜像最短 5 分钟才能触发一次，刚点完马上再点会提示稍后重试；单次同步超过 30 分钟会按超时处理，仓库很大时不适合用镜像，应该改成本地上传。



**第4步 去 GitHub 确认文件已经到位**

打开 https://github.com/你的用户名/你的用户名.github.io，如果能看到 index.html 和 README.md，文件有提交时间，就说明推送成功了

## 开启 GitHub Pages

![image-20261226220000761](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/22/23554_image-20261226220000761.png)

**第 1** **步　进入 Pages** **设置**

还是在 GitHub 仓库页面，点顶部的 Settings，在左侧栏往下找，点 Pages（在 Code and automation 分组里





**第 2** **步　把 Source** **设为 Deploy from a branch**

页面中部的 Build and deployment 里，Source 下拉选 Deploy from a branch，意思是「用仓库里某个分支的文件直接发布」，不需要额外写配置。选完后会出现分支和目录两个下拉框，





**第 3** **步　选分支和目录，保存**

Branch 下拉里会出现仓库现有的分支名。以仓库首页左上角实际显示的名字为准：显示 master 就选 master，显示 main 就选 main。Gitee 建立的仓库默认是 master，GitHub 新建的空仓库在被推送后通常也是 master，但两者都见过，所以以你眼前看到的为准。

旁边的目录框选 / (root)，表示从仓库根目录找 index.html。然后点 Save。



**第 4** **步　等构建完成**

保存后 GitHub 会立刻开始构建。点仓库顶部的 Actions 标签，能看到一个叫 pages build and deployment 的任务在跑，黄点表示进行中，变成绿色对勾表示完成。





**第 5** **步　拿到访问地址**

构建完成后回到 Settings → Pages，页面顶部会出现一行「Your site is live at https://…」，右边是 Visit site 按钮。



# 打开并验证你的网站

在浏览器输入 https://你的用户名.github.io 回车。第一次访问可能还会 404 或显示旧内容，因为构建需要时间：通常 1 到 10 分钟，第一次会久一些。等 Actions 变绿后再刷新。





# 更新内容

日常更新只需记住一条：改 Gitee，不改 GitHub。

在 Gitee 仓库里编辑或上传文件，提交后镜像会自动触发（也可以手动点「更新」，两次之间至少隔 5 分钟）；推送完成后，GitHub Pages 会自动重新构建，通常 1 到 3 分钟生效。刷新网址就能看到新内容。

几个容易踩的点：图片不要直接粘进网页文件里，先把图片上传到仓库，再用相对路径引用，例如 `<img src="/Users/coder/Note/handout/docs/git/images/a.jpg">`；每次更新后先看 GitHub 仓库里文件时间是不是新的，再看 Actions 是否又跑了一次，两处都对上才算走完；令牌到期那天同步会突然失败。