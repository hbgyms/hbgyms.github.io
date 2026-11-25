---
editLink: false
#lastUpdated: false
categories:
    - 杂碎逆袭史
    - 杂碎逆袭史22
tags:
    - Linux
    - Linux5
---

# 测试

::: warning 笔者说
如果你已经将之前本地版本推送到了远程仓库，那么在下一次推送的时候就需要加上 `-f` 参数了。

`git push -f`

但是 GitHub 或者公司内的 GitLab 等，默认都是禁止强 2 制推送的，需要设置一下，所以还是多加注意吧 2`。
:::

::: code-group

```sql [正例]
# email 不是主键，也没有设置唯一约束，根据熵增定律，查询结果是有可能会出现多条的
SELECT * FROM `sys_user` WHERE `email` = 'charles7c@126.com' LIMIT 1;
```

```sql [反例]
# user_id 是主键，主键是非空唯一的，那么不需要添加 LIMIT 进行限制
SELECT * FROM `sys_user` WHERE `user_id` = 1;
```

:::

```mermaid
classDiagram
Class01 <|-- AveryLongClass : Cool
<<Interface>> Class01
Class09 --> C2 : Where am I?
Class09 --* C3
Class09 --|> Class07
Class07 : equals()
Class07 : Object[] elementData
Class01 : size()
Class01 : int chimp
Class01 : int gorilla
class Class10 {
  <<service>>
  int id
  size()
}

```
