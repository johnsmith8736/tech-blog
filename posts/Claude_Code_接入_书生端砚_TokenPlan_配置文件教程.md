---
title: "Claude Code 接入书生·端砚 TokenPlan 配置文件教程（Linux / macOS / Windows）"
date: "2026-11-29"
excerpt: "用配置文件把 Claude Code 接到书生·端砚 TokenPlan：在 ~/.claude/settings.json 的 env 里写入 discovery-api.intern-ai.org.cn 的地址、API Key 和模型 ID，并在 ~/.claude.json 加入 hasCompletedOnboarding 跳过登录引导，附 Linux、macOS、Windows 三端写法。"
category: "AI"
tags: [Claude Code, 书生端砚, TokenPlan, 配置文件, Linux, macOS, Windows]
status: online
---

# Claude Code 接入书生·端砚 TokenPlan 配置文件教程（Linux / macOS / Windows）

## 一、准备工作

- 注册并登录 [书生·端砚](https://discovery.intern-ai.org.cn/)，进入 [TokenPlan 科研模型](https://discovery.intern-ai.org.cn/token-plan/home)，选择页面顶部的 **API Key**，点击"创建 API Key"并立即复制完整 Key。完整 Key 仅展示一次，关闭页面后无法再次查看；单用户最多创建 10 个，全部 Key 共享墨点账户并合并计算限额。
- 并非所有模型都能被 Claude Code 调用：开始前请确认所选模型支持 **Anthropic Messages** 协议和 **Tool Use**，否则会出现对话正常但文件操作失败的情况。
- 安装 Node.js 18+ 和 Claude Code：

```bash
npm install -g @anthropic-ai/claude-code
claude --version
```

Windows 还需要安装 [Git for Windows](https://git-scm.com/download/win)。

## 二、需要写入的两个文件

Claude Code 会从 `~/.claude/settings.json` 的 `env` 字段读取环境变量，把 TokenPlan 的地址、密钥和模型写在这里即可持久生效，无需每次 `export`。同时在 `~/.claude.json` 顶层加入 `"hasCompletedOnboarding": true`，跳过首次启动的登录引导。

> `hasCompletedOnboarding` 只跳过引导界面，真正完成鉴权的是 `settings.json` 里的 `ANTHROPIC_AUTH_TOKEN`，两处都要配置。

各平台路径：

- Linux：`/home/<用户名>/.claude/settings.json`、`/home/<用户名>/.claude.json`
- macOS：`/Users/<用户名>/.claude/settings.json`、`/Users/<用户名>/.claude.json`
- Windows：`C:\Users\<用户名>\.claude\settings.json`、`C:\Users\<用户名>\.claude.json`
- WSL：使用 WSL 内部的 Linux 家目录，不要写 `/mnt/c/Users/...`

## 三、Linux / macOS

### 3.1 写入 settings.json

先创建配置目录：

```bash
mkdir -p ~/.claude
```

如果 `~/.claude/settings.json` 不存在，直接写入（把 `YOUR_TOKENPLAN_API_KEY` 换成自己的 Key）：

```bash
cat > ~/.claude/settings.json <<'EOF'
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://discovery-api.intern-ai.org.cn",
    "ANTHROPIC_AUTH_TOKEN": "YOUR_TOKENPLAN_API_KEY",
    "ANTHROPIC_MODEL": "Sage-S2.1-Flash",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "Sage-S2.1-Flash",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "Sage-S2.1-Flash",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "Sage-A1.5",
    "CLAUDE_CODE_SUBAGENT_MODEL": "Sage-A1.5"
  }
}
EOF

chmod 600 ~/.claude/settings.json
```

如果文件已经存在，不要覆盖，用编辑器把上面的 `ANTHROPIC_*` 和 `CLAUDE_CODE_*` 键合并进已有的 `env` 对象；没有 `env` 就新增一个。`env` 里的值必须全部是字符串。

### 3.2 写入 .claude.json

如果 `~/.claude.json` 不存在，直接写入：

```bash
cat > ~/.claude.json <<'EOF'
{
  "hasCompletedOnboarding": true
}
EOF

chmod 600 ~/.claude.json
```

如果文件已经存在，不要覆盖，用编辑器打开，在最外层花括号内加一行：

```text
"hasCompletedOnboarding": true
```

注意 JSON 逗号：这一行后面还有其他字段时，行尾要加逗号；它是最后一个字段时不要加。

### 3.3 启动验证

```bash
cd ~/your-project
claude
```

进入后先发送一个简单问题，再执行一个需要读取项目文件的任务，验证普通对话和工具调用。普通对话可用但文件操作失败时，请确认所选模型和接口均支持 Tool Use。

也可以直接测试：

```bash
claude -p "只回复：TokenPlan 配置成功"
```

如返回鉴权错误，请检查 Base URL、Key 是否完整，以及是否复制了创建页面展示的完整 Key。

## 四、Windows（PowerShell）

### 4.1 写入 settings.json

如果 `C:\Users\<用户名>\.claude\settings.json` 不存在，执行：

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude" | Out-Null

$json = @'
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://discovery-api.intern-ai.org.cn",
    "ANTHROPIC_AUTH_TOKEN": "YOUR_TOKENPLAN_API_KEY",
    "ANTHROPIC_MODEL": "Sage-S2.1-Flash",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "Sage-S2.1-Flash",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "Sage-S2.1-Flash",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "Sage-A1.5",
    "CLAUDE_CODE_SUBAGENT_MODEL": "Sage-A1.5"
  }
}
'@

[System.IO.File]::WriteAllText("$HOME\.claude\settings.json", $json, (New-Object System.Text.UTF8Encoding($false)))
```

如果文件已经存在，不要覆盖，把对应的键合并进已有的 `env` 对象。

### 4.2 写入 .claude.json

如果 `C:\Users\<用户名>\.claude.json` 不存在，执行：

```powershell
$json = @'
{
  "hasCompletedOnboarding": true
}
'@

[System.IO.File]::WriteAllText("$HOME\.claude.json", $json, (New-Object System.Text.UTF8Encoding($false)))
```

如果文件已经存在，不要覆盖，用编辑器在最外层加入 `"hasCompletedOnboarding": true`，并注意逗号。

### 4.3 启动验证

```powershell
cd C:\path\to\your-project
claude
```

测试：

```powershell
claude -p "只回复：TokenPlan 配置成功"
```

如果在 WSL 里运行 Claude Code，请回到第三节，用 Linux 路径写入 WSL 家目录。Windows 版和 WSL 版读取的是各自的配置文件。

## 五、配置项说明

- `ANTHROPIC_BASE_URL`：`https://discovery-api.intern-ai.org.cn`。注意与 DeepSeek 不同，结尾**没有** `/anthropic` 后缀，直接写域名即可。
- `ANTHROPIC_AUTH_TOKEN`：TokenPlan API Key 原文，不要加 `Bearer ` 前缀。
- `ANTHROPIC_MODEL`：默认模型。示例用 `Sage-S2.1-Flash`，512K 上下文，支持文本与图像输入。
- `ANTHROPIC_DEFAULT_OPUS_MODEL`、`ANTHROPIC_DEFAULT_SONNET_MODEL`：`/model opus` 和 `/model sonnet` 时使用的模型，这里与默认模型保持一致。
- `ANTHROPIC_DEFAULT_HAIKU_MODEL`：`/model haiku` 时使用的模型，示例用更便宜的 `Sage-A1.5`。
- `CLAUDE_CODE_SUBAGENT_MODEL`：子代理使用的模型。

### 可选模型

以下模型均支持 Anthropic Messages 协议，可替换上面的模型 ID（价格单位为墨点／百万 Token，以官方"模型限额与计费"页面实时为准）：

- `Sage-S2.1-Flash`：文本、图像输入，512K 上下文，未命中输入 8 / 输出 28
- `Sage-A1.5`：文本、图像输入，512K 上下文，未命中输入 4 / 输出 16
- `Sage-A1.5-Taiyi`：文本输入，512K 上下文，未命中输入 32 / 输出 128
- `Atria-Dawn`：文本输入，512K 上下文，未命中输入 80 / 输出 280
- `Agents-A1`：文本、图像输入，256K 上下文，未命中输入 4 / 输出 16
- `intern-s2`：文本、图像输入，256K 上下文，未命中输入 30 / 输出 180
- `deepseek-v4.1-flash-1017`：文本输入，1M 上下文，未命中输入 1000 / 输出 4000
- `glm-5.3`：文本输入，1M 上下文，未命中输入 8000 / 输出 28000
- `qwen3.8-27b`：文本、图像输入，256K 上下文，未命中输入 800 / 输出 2700

也可以用 API 查询当前 Key 可调用的模型（不扣减墨点）：

```bash
curl https://discovery-api.intern-ai.org.cn/v1/models \
  -H "Authorization: Bearer YOUR_TOKENPLAN_API_KEY"
```

注意：`GET /v1/models` 返回可见模型，但不代表每个模型都支持 Anthropic Messages 和 Tool Use，接入 Claude Code 前请以"模型限额与计费"清单为准。调用按墨点计费，可在"科研模型 → 用量查询"查看 Token 用量，在"个人中心 → 墨点余额"查看余额。

> 不要将 API Key 写入代码、提交到代码仓库或粘贴到公开的截图和日志中。怀疑 Key 泄露时，请立即停用或删除并创建新 Key。

参考：[书生·端砚 TokenPlan 官方 Claude Code 接入文档](https://discovery.intern-ai.org.cn/token-plan/home?tabIndex=3&dockey=01-claude-code.md)
