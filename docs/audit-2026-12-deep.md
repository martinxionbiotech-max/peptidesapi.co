# peptidesapi.co — 全站深度审计（2026-12-17，Round 4）

**审计对象：** 本地 `site/dist` 构建，2026-12-17；261 个 HTML 页面，另有 `404.html`。
**线上状态：** `https://peptidesapi.co/` 当前未解析（curl 000）。本报告是本地构建审计，不是线上抓取结果。
**前序基线：** `docs/audit-2026-12-full.md`（112 页，Phase 1/样本基线）。

## 1. 结论

| 画面 | 判断 |
|---|---|
| 结构 / SEO / 法律信任层 | 通过，可作为 production-grade 站点外壳继续完善 |
| 资料库数据完整性 | **BLOCKED**：55 条 `sample`、35 条仅 `SRC-INTERNAL`、0 条 `verified` |
| AIO / 机器可读层 | 强，但 markdown sidecar 仅覆盖知识文章，Market 仍为空来源 |
| 总评分 | **76.1 / 100** |

站点已经不是 Phase 1 的“只有骨架”状态：页面、schema、来源链、法律页、方法论、公司核验、知识文章和机器可读索引均已形成完整系统。当前的主要约束已经不是页面数量，而是**样本数据与真实来源之间的证据缺口**。

## 2. 七维评分

| 维度 | 权重 | 得分 | 加权分 | 依据 |
|---|---:|---:|---:|---|
| 完整度 | 15% | 92 | 13.8 | 261 页；sitemap 260；法律页 7/7；404；搜索；唯一孤儿是 noindex 的 `/admin/` |
| SEO | 20% | 88 | 17.6 | title/description/canonical/H1/断链全部通过；但 title 中位 27 字符，部分静态/索引页标题过短 |
| AIO | 15% | 80 | 12.0 | llms 覆盖 260/260 sitemap URL；261 页有 JSON-LD；但 sidecar 仅 11 个，Market 0 个外部引用 |
| 数据一致性 | 15% | 58 | 8.7 | 55 sample / 155 partially_verified / 0 verified；35 条仅内部来源；无重复 CAS/CID/名称 |
| 原创性 | 15% | 93 | 14.0 | 5-gram >0.12 的篇对 0；数据页与文章未出现近重复 |
| 主观见解 | 10% | 45 | 4.5 | 知识文章 11/11 有 stance；18 个 collection guide 0/18，编辑口径合计 38% |
| 内容深度 | 10% | 55 | 5.5 | knowledge 中位 716 词；data 177 / research 149 / tech 183 / market 176；实体页仍偏薄 |
| **总分** | **100%** |  | **76.1** |  |

## 3. 实测证据

### 3.1 页面与元数据

- `htmlPages`: 261（另生成 `404.html`）
- `indexable`: 260；`sitemapUrls`: 260；`sitemap.xml` 存在，`robots.txt` 指向该文件
- `searchRecords`: 221（210 entities + 11 knowledge notes）
- `noindex`: 1（`/admin/`）
- `forms`: 4（RFQ、登录、admin 表单等公开或管理输入）
- title >60 / 空：0 / 0；description 越界 / 空：0 / 0
- 重复 title / description / canonical：0 / 0 / 0
- H1 异常：0；canonical 缺失：0；内部断链：0
- 孤儿页：1（`/admin/`，故意 noindex）
- 点击深度：0=1，1=41，2=155，3=64

### 3.2 结构化数据

- 261/261 页有 JSON-LD
- `BreadcrumbList` 261/261
- `Organization` 含 `legalName`、`USCC`、`address`、`sameAs`、`logo`
- `ContactPoint` 786 条：每页 3 个角色（info / sales / admin）
- `Article` 11、`FAQPage` 11、`TechArticle` 1、`CollectionPage` 23、`Dataset` 18
- `og:title` / `og:image` / `og:site_name` / `og:url` / `twitter:card` / viewport：261/261

### 3.3 内容与来源

| 区块 | 页数 | 外部链接页 |
|---|---:|---:|
| data | 135 | 117 |
| research | 56 | 50 |
| tech | 26 | 8 |
| market | 15 | 0 |
| knowledge | 12 | 11 |
| 静态 / 信任页 | — | sources 1、company-verification 1 |

- 外部链接：237 条，21 个域名（PubChem 118、UniProt 49 为主）
- `llms.txt`: 260/260 sitemap URL 全部覆盖；另有 11 个知识 `.md` sidecar，共 271 个唯一 URL
- 近重复 5-gram >0.12：0 对
- 内容深度中位：knowledge 716；data 177；research 149；tech 183；market 176
- 信任页词数：methodology 965；company-verification 1,200；about 601；sources 712；contact 374；corrections 311；RFQ 245；search 93

### 3.4 数据状态

- 210 entities / 224 relationships / 112 molecule rows / 43 target rows
- `sample`: 55
- `partially_verified`: 155
- `verified`: 0
- 只引用 `SRC-INTERNAL`: 35

35 条内部来源记录分布：

- documents 2、equipment 4、manufacturers 3、materials 8、modifications 3、patents 1、processes 1、products 6、signals 1、sites 3、suppliers 3

Market 门户的 10 个实体记录（manufacturers / sites / suppliers / signals）目前全部为 sample，15 个 Market 页面 0 个外部来源链接。

## 4. 本轮审计中已修复的口径问题

审计过程中发现并修正了 3 个公开口径问题，均已构建并 verify：

1. **首页 description 残留 “Independent”**：站点已由 Sichuan Jisheng 运营，首页 meta 与 `llms.txt` 的 “Independent B2B…” 与 About 的 operator disclosure 矛盾 → 改为 B2B 表述。
2. **`llms.txt` 把所有实体列在 “## Sample records”**：155 条 partially_verified 被误标为 sample → 改为 “## Record index”，并在 Editorial policy 说明每条记录有 verification label。
3. **Teriparatide 重复记录**：`MOL-000002`（sample）与 `MOL-000050`（partially_verified）共享 CAS 52232-67-4 / CID 16133850 → 删除新增重复 `MOL-000050`；复核后 CAS/CID/InChIKey/UniProt 无重复。

同步更新 README、PROJECT_TASKS、PROJECT_LOG、QA_REPORT 与 enrichment 文档的计数。

## 5. 关键短板

1. **数据可信度仍是第一短板。** 55 条 sample 与 35 条 internal-only 没有解决；0 条 verified。站点可以展示模型，但不能作为生产采购/法规依据。
2. **Market 是最空的数据库。** 15 个 Market 页面 0 外部链接；manufacturers / suppliers / sites 全部是 sample，且没有独立来源链。企业记录不能靠公司官网自述升为 `verified`。
3. **编辑内容 stance 覆盖率被 collection guides 拉低。** 知识文章 11/11 有 `In our view`，但 18 个 collection guide 没有；按编辑内容分母（11 + 18）计算是 38%，低于 70% 目标。
4. **实体页深度只有导航级。** data / research / tech / market 中位 149–183 词，主要靠身份字段与相关链接；缺少每个记录的决策说明、适用边界或证据说明。
5. **AIO 侧车只覆盖知识文章。** 261 页中 11 个 markdown sidecar；collection / entity 页仍只有 HTML。
6. **标题偏短。** title 中位 27 字符；`Disclaimer`、`Terms of use`、`Sites — MARKET` 等静态/索引标题没有场景词或品牌语境。meta 合规不等于标题有检索表达力。

## 6. 优先修复清单

| 编号 | 优先级 | 动作 | 预估增益 | 工时 |
|---:|---|---|---:|---:|
| 1 | P0 | 替换 55 条 sample；先从 35 条 `SRC-INTERNAL` 开始，按“记录 ID → 字段 → 公开来源 → 人工复核”升级；没有来源的保持 sample | 数据一致性 58→75（+2.6） | 分批，1–2 周 |
| 2 | P0 | Market 真实化：10 个 manufacturer/supplier/site/signal 记录补官网、注册/公告/监管来源；没有内容的保持 sample 或标注 internal-only | 数据一致性 + AIO 约 +1.5 | 1–2 天 |
| 3 | P1 | 18 个 collection guide 各加 60–90 词 `In our view`（判断 + 本页理由 + 例外），编辑内容 stance 38%→100% | 主观见解 45→80（+3.5） | 0.5–1 天 |
| 4 | P1 | 给 data/research/tech/market 高频实体页加“record scope / what to request / reading boundary”短段，不编造规格数字 | 内容深度 55→68（+1.3） | 2–3 天 |
| 5 | P2 | 为 collection index 与高价值实体页补 markdown sidecar；保持 `llms.txt` 的 sitemap 集合差为 0 | AIO 80→87（+1.0） | 1–2 天 |
| 6 | P2 | 静态/索引页标题加场景或角色后缀，例如 `Disclaimer — Peptides API Intelligence`，同时保持 ≤60 | SEO 88→92（+0.8） | 0.5 天 |
| 7 | P2 | 生产化：Cloudflare Pages/DNS、托管 PostgreSQL、R2、管理员与 `SESSION_SECRET` 生产凭证；当前无可线上验证 | 完整度/交付 + | 部署阶段 |

> 全部 P0 完成后，生产发布才具备“资料库”资格；当前状态适合 staging / 内部评审，不适合作为可采购肽类数据库公开上线。

## 7. 质量门判定

```text
Quality Gate
STATUS: BLOCKED

Critical
- 55 sample + 35 internal-only + 0 verified; Market 10 entities have no external source.
- Cannot claim production data integrity.

Issues
- collection guide stance 0/18.
- entity page depth median 149–183 words.
- markdown sidecar coverage 11/261.
- short static/index titles.

Required Fixes
- P0 data/source replacement.
- P1 collection guide stance and entity-page depth.
- P2 sidecar coverage and title composition.
```

**审计结论：** 结构、SEO、法律/信任层和机器可读层已明显成熟；但资料库数据仍是 sample/partial 混合物，不能把“页面完整”误当成“数据可投产”。
