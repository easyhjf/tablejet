# TableJet — Native Windows Database Studio

<p align="center">
  <img src="./assets/logo.png" alt="TableJet" width="84" />
</p>

**Official Website / 官网**: https://easyhjf.github.io/tablejet/  
**Downloads / 下载安装包**: https://github.com/easyhjf/tablejet/releases  
**Feedback & Bug Reports / 问题反馈**: https://github.com/easyhjf/tablejet/issues

---

## What is TableJet? / 简介

**TableJet** is a fast, local-first, native Windows 64-bit database workspace (compiled native binary — no JVM, no Electron) supporting **MySQL, MariaDB, PostgreSQL, SQLite, Redis, MongoDB, SQL Server, Oracle**, plus **KingbaseES** and **Dameng DM** (Pro).

TableJet 是一款零 JVM、零 Electron 的原生 Windows 64 位数据库工作台，常规内存约 35–80 MB、冷启动秒开，专注于真实生产现场的安全性与开发效率：

- **Production Safety Guardrails / 生产防误操作**：开发/测试/生产红橙绿环境带、生产库写入输库名确认、无 `WHERE` 的 `DELETE`/`UPDATE` 自动 `COUNT(*)` 影响行数预估、服务端会话级只读锁与手动提交回滚。
- **Privacy-First AI SQL Optimizer / 隐私优先 AI SQL 优化**：绝不读取或上传任何业务表行数据，仅发送 DDL/索引/执行计划（支持 DeepSeek、千问、OpenAI、Claude、本地 Ollama/LM Studio），支持改写前后实测耗时对比与结果集哈希一致性校验。
- **Visual ER Modeling & Cross-Engine Schema Sync / ER 建模与跨库同步**：逆向 ER 自动布局、在线改表差异同步，支持 MySQL ↔ PostgreSQL ↔ SQLite 跨库结构比对与字段改名识别。
- **Native Performance & Large Data / 原生高速与大对象**：内置 SSH 隧道与跳板机、20 万字段 Redis Hash 分页秒开、支持 512 MB SQL 文件导入与连接逐步诊断。
- **Multi-Format Data Dictionary / 数据字典导出**：HTML 与 Markdown 永久免费，Pro 支持一键生成带目录 Word (`.docx`) 与分表 Excel (`.xlsx`)。

## Community & Support / 交流与联系

- **QQ 交流群**：`1136079252`（扫码见官网，公测期间反馈有效 Bug 赠送 Pro 早鸟码）
- **Email / 联系邮箱**：`2444100685@qq.com`
- **GitHub Issues**：https://github.com/easyhjf/tablejet/issues

> Note: This repository hosts the official TableJet landing page, release installers, SHA-256 verification manifests, and public issue tracker.
