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

Token（访问令牌）是一串代替账号密码的字符。Gitee 推送时不方便拿着你的 GitHub 密码去登录，就改用这个令牌。只要令牌有效，它就能往你的仓库写东西，所以它的保管级别等同于账号密码。生成`Access Token`地址：https://github.com/settings/tokens/new。



![image-20261226210733271](https://raw.gitcode.com/loveagri/pic/raw/main/2026-12-26/21/55493_image-20261226210733271.png)











