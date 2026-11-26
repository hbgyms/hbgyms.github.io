#!/usr/bin/env sh

# 加载.env文件中的变量
while IFS="=" read -r key value; do
  if [ -z "$key" ]; then
    continue
  fi
  export "$key"="$value"
done < .env


message=${1:-"commit"}

# 确保脚本抛出遇到的错误1
set -e

git add -A
git commit -m  "build: $message"

# 推送到gitee
echo "------push to gitee start"
git push -u git@gitee.com:loveagri/handout.git master
echo "------push to gitee end"


echo "-------------------------------------------------------------------"
# 推送到github
echo "------push to github start"

# git config --global http.proxy socks5://127.0.0.1:10808
# git config --global https.proxy socks5://127.0.0.1:10808

git push -u --force git@github.com:hbgyms/hbgyms.github.io.git master

# git config --global --unset http.proxy
# git config --global --unset https.proxy

echo "------push to github end"

