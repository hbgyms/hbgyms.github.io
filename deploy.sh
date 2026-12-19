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
git push -u git@gitee.com:loveagri/handout.git main
echo "------push to gitee end"


echo "-------------------------------------------------------------------"


# 推送到github
echo "------push to github start"

# git push -u https://hbgyms:$GITHUB_PAT@github.com/hbgyms/hbgyms.github.io.git main
git push -u git@github_hbgyms:hbgyms/hbgyms.github.io.git main

echo "------push to github end"

