# DSH 0.2.2-rc.1 兼容说明

本补丁将 DSH 最低版本声明调整为 ">=0.2.2-rc.1"；保留 Node.js 原要求、生产依赖、23 个技能、工具、导演台与表单、更新逻辑和工程数据格式。包版本仍由项目原有发布流程管理。

## 兼容依据

对比 DSH 公开标签 dsh-v0.2.2-rc.1（66491b05e3f05ad35bcdd4f6cd7ed26041d9e3db）与 dsh-v0.2.2-rc.3（38a6a5c965aa99ab525161efb7cc5cf1fe62fced），以及实际安装的 rc1：

- 插件使用的 skills/tools/connection、effect/inject 清理方式和 Web 入口在 rc1 已存在；直接挂载及原生 PluginManager 安装、移除、重新安装已测试。
- listBundles 的 updatable:boolean 到 update:registry/git 是实际版本差异；当前更新依赖依据 source/installed/availability 分类，不读取这两个字段，因此无需适配该处或移除更新功能。
- 原生 evaluatePluginCompatibility 按包含 prerelease 的版本范围判断，原先最低 rc3 的声明会挡住 rc1；新增原生门禁回归同时覆盖 rc1、rc3、过低宿主及原 rc3-only 声明。

## 渲染子进程

仅用于诊断的 stdout/stderr 单行待处理缓冲上限为 4 Ki 字符，超长行的剩余内容丢弃至下一个换行，随后继续读取；展示会先对截断前缀脱敏（包含未闭合的带引号凭据和 URL userinfo），再在原有 1,600 字符限额内附加“日志已截断”标记；仅因显示限额被缩短的行也带标记。长日志不终止命令，后续真实错误照常保留。启用 captureStdout 时，协议 stdout 保持完整，单次命令累计捕获上限为 256 Ki 字符；只有协议捕获超限才停止子进程并报告 CLI_OUTPUT_LIMIT，保留工程。浏览器探测不会吞掉该错误并继续下载。这是跨宿主版本的资源问题，不是 rc1 新增约束。

显式透传官方 HYPERFRAMES_CHROME_SANDBOX 环境变量，不设置默认值。未设置时保留官方 CLI 行为；0/1 仅在操作者显式配置时传入，无关环境变量仍被过滤。

若 Windows 出现 GPU process launch failed: error_code=18，可先检查浏览器环境，并按实际需要在启动 DSH 的终端中显式设置 HYPERFRAMES_CHROME_SANDBOX=0 后重启同一 profile。该值使官方 CLI 使用 --no-sandbox 等参数，降低 Chromium 进程隔离；它是排障选项，不是本补丁自动开启的行为。值1或移除变量后重启可恢复原选择。本次当前桌面宿主原生导出已直接成功，不要求所有机器设置该选项。

## 验证

~~~bash
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm test
node --check lib/client.js
node --test .github/scripts/npm-registry-verification.test.mjs
~~~

真实 rc1 门禁测试需设置 DSH_TEST_HOST 为 DSH 安装根目录（其下有 node_modules/@deepseek-ai/dsh-app-boot），再执行 pnpm test。未设置时该原生测试明确跳过；普通单元/Mock 测试不替代真实宿主验收。

Windows/Node24 的本地验证包括原生服务、安装卸载重装、独立完整 rc1 Web 的核心 UI、官方 Studio，以及三模板各3秒的实际 MP4 导出与完整解码。当前桌面 profile 也通过原生注册、Studio和导出验证。Node22及其他系统的真实渲染、所有主题/字体逐像素视觉、原生文件选择器、跨插件样式同步、远端真实更新安装仍未穷举验证。跨平台单元测试由仓库 CI 独立执行。

## 配置、数据与回滚

无需新增配置或 exact-version 豁免。工程仍在 DSH_HOME/data/dsh-hyperframes（默认 ~/.dsh/data/dsh-hyperframes），共享更新偏好沿用原存储，不做数据结构迁移。

升级前通过原生插件管理器记录来源和版本，并在停止预览/渲染后备份 profile 配置及工程。若需回退，通过原生插件管理器重装与宿主版本匹配的旧包，保留工程数据，再按宿主提示重启；原 rc3-only 版本在 rc1 上仍会触发最低版本门槛。
