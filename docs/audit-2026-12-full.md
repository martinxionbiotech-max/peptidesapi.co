# peptidesapi.co — 全站深度审计（2026-12-17）

**审计对象：** 本地 `site/dist` 构建，2026-12-17；112 个 HTML 页面，另有 `404.html`。
**线上状态：** `peptidesapi.co` 当前未解析/未部署；本报告是本地构建审计，不是线上抓取结果。
**前序报告：** `docs/audit-2026-12-content.md`（内容基线 + Round 1 修复对照）。

## 1. 结论

**生产发布：BLOCKED（资料库仍是 sample 阶段）。**
**E-E-A-T 主体和信任层：基本到位，需继续补内容厚度与真实来源。**
**结构与 SEO：通过。**

本轮最重要的变化是：站点已统一使用 Sichuan Jisheng Biopharmaceutical Co., Ltd. 的法定主体信息，并补了方法论、公司核验、更正政策、7 页法律 suite、404、OG/logo、Breadcrumb、FAQ 和 markdown sidecar。剩余主要问题不是“缺页面”，而是**样本记录没有换成真实来源数据**。

## 2. 当前量化结果

| 指标 | 当前值 | 说明 |
|---|---:|---|
| HTML 页面 | 112 | 构建另生成 `404.html`；verify 统计 112 |
| indexable / sitemap | 111 / 111 | 集合差为空；`/admin/` noindex |
| 搜索索引 | 72 | 64 entities + 8 knowledge notes |
| Title 越界 / 重复 | 0 / 0 | 中位 40 字符 |
| Description 越界 / 重复 | 0 / 0 | 中位 151 字符 |
| H1 异常 / canonical 缺失 | 0 / 0 | 1 个 noindex（admin） |
| 内部断链 | 0 | — |
| BreadcrumbList | 112/112 | — |
| OG image | 112/112 | 默认 OG + 4 个门户原 SVG 均回退到 PNG |
| Organization schema | 129 节点 | 112 页均含 `legalName`、`address`、`identifier`、`sameAs` |
| FAQPage / TechArticle / Article | 8 / 1 / 8 | 8 篇知识文章 FAQ + `In our view`；方法页 TechArticle |
| markdown sidecar | 8 | 仅 8 篇知识文章 |
| 外部链接（剔除自有域） | 76 元素 / 47 URL / 16 域名 / 39 页 | 含公司核验的政府来源 |
| 近重复 5-gram 超过 0.12 | 1 对（0.123） | `/data/` 与 `/knowledge/` |
| 内容深度 | knowledge 725 中位；data 190；tech 178；research 159；market 170 | 实体页仍偏薄 |
| 实体 / 关系 | 64 / 134 | 重名 0、重复标识符 0、悬空 related 0 |
| sample / partially_verified / verified | 55 / 9 / 0 | 85.9% 仍为 sample |

## 3. E-E-A-T 审计

### 已到位

- **法定主体**：Sichuan Jisheng Biopharmaceutical Co., Ltd. / 四川吉晟生物医药有限公司
- **USCC**：91511100337840136D
- **地址**：No. 3 Jianye Avenue, High-tech Zone, Leshan, Sichuan 614000, China
- **成立年份**：2015
- **页面层**：页脚 112/112 页显示 `Operated by ... · USCC ...`；所有法律页有运营主体；About 有公司块；Contact 有 Operator 块。
- **Schema**：Organization 含 `legalName`、`alternateName`、`identifier`、`address`、`foundingDate`、`logo`、`sameAs`（chinapeptidesapi.com 与 company-verification）。
- **信任页**：privacy / terms / cookies / accessibility / disclaimer / compliance / declarations 7/7；`/methodology/` 837 词；`/company-verification/` 866 词；`/corrections/` 311 词；About 601 词。
- **署名**：8 篇知识文章有 `reviewedBy: Sichuan Jisheng Technical Team`，可见 byline 与 schema 同源；Article `author` 指向 Organization。
- **公司核验**：新增 `/company-verification/`，列出 jisheng 的 10 条公司级来源（政府许可、政府名单、新闻稿、行业数据库），并明确是 company-level，不是产品批准或 site GMP 范围。

### 尚未到位

1. **真实数据仍是核心短板**：55 条 sample + 9 条 partially_verified，0 条 verified；35 条仅引用无 URL 的 `SRC-INTERNAL`。这不影响公司主体可信度，但直接影响资料库可信度。
2. **Market 门户 15 页 0 个外部来源链接**；制造商、供应商和 sites 仍是 sample 记录。
3. **方法页 837 词、公司核验 866 词**：低于 skill 建议的 900–1,200 / 1,200–2,000 目标；不是阻断项，但可继续加厚。
4. **`sources` 页 289 词**：仍偏短；它是信任页而不是只有链接列表，建议补来源分级、冲突处理、核验步骤的完整解释（或把方法页内容链接得更明显）。
5. **未提供个人审核人**：没有编造 Person；目前使用团队组织 `Sichuan Jisheng Technical Team`。如果业主要求个人署名，需要真实姓名、职务和授权。
6. **无第三方独立审计/认证**：平台目前有的都是公司自述 + 政府公开记录；不应把 company verification 说成第三方认证。
7. **无生产联系方式验证**：`hello@peptidesapi.co` 仍是平台邮箱；`aaron@chinapeptidesapi.com` 等 jisheng 邮箱未迁移到平台。若要求全站统一公司联系方式，需要邮箱路由确认后替换。

## 4. 资料库内容审计

### 正面

- 64 条实体、134 条关系；所有 related 目标存在；无重名；无跨实体重复 CAS/CID/PMID/NCT。
- 6 个 molecule、3 个 target、4 个 trial、3 个 publication 的来源已改为记录级链接（PubChem CID、ChEMBL、DrugBank、UniProt、NCT、PMID）。
- 8 篇知识文章 445–856 词，全部有来源、FAQ、`In our view` 和 markdown sidecar。
- `llms.txt` 覆盖全部 sitemap HTML 和 8 个知识 sidecar，共 120 条链接。
- 法律页、404、OG、logo、Breadcrumb 全部有产物。

### 缺口

- 55/64 条 sample：包括全部 6 个 molecule、6 个 product、3 个 modification、3 个 quality、2 个 document、5 个 method、3 个 supplier、3 个 site 等。
- 35 条只引用 `SRC-INTERNAL`；Market 15 页无外部来源；这些不能用“公司主体已核验”替代产品级证据。
- 部分实体页正文 86–150 词（market signals、research patents、targets、materials、equipment 等）；它们是数据表而非决策参考。
- 知识文章以外的 104 个 HTML 页面仍无 markdown sidecar；`FAQPage` 只在 8 篇知识文章。
- 无验证的 `verified` 记录；`sample` 页面可以说明模型，但不能作为生产医药/采购依据。

## 5. 技术/配置审计

- `robots.txt` 指向自定义 `sitemap.xml`；`site-audit.py` 报 `sitemap-0.xml MISSING` 是默认命名不适配，不是缺陷。
- `404.html` 存在；`noindex` 仅 `/admin/` 1 页。
- `_headers` 包含基础安全头；知识 `.md` 侧车有 `Content-Type: text/markdown`。
- API：登录/RFQ 单实例内存限速、Cookie 变更请求 Origin 校验已实现；专用 CSRF token、多实例共享限速仍需生产化。
- 仍无 Cloudflare Pages / DNS / 托管 PostgreSQL / R2 生产凭证；无线上验证。

## 6. 优先修复清单

1. **P0｜替换 55 条 sample**：至少先处理 35 条只有 `SRC-INTERNAL` 的记录；保留 `sample` 标签直到有记录级来源。
2. **P0｜Market 真实化**：15 页目前没有外部来源，不应作为可采购 directory 发布。
3. **P1｜公司主体与产品边界**：company-verification 只支持公司级事实；每个产品/站点仍需独立批准、GMP 范围、批次和规格证据。
4. **P1｜补厚信任页**：`/methodology/`、`/company-verification/`、`/sources/` 继续补到目标长度；增加真实审核人（若业主提供）。
5. **P1｜生产联系方式**：确认 `hello@peptidesapi.co` 是否能收信；如要统一公司邮箱，迁移到可收信的公司域名别名，不能直接改成未验证地址。
6. **P2｜AIO 扩展**：为其余页面生成 markdown sidecar；视需要扩 FAQ/TechArticle。
7. **P2｜生产安全**：CSRF token、共享限速、secret 管理、R2 签名访问的真实 bucket 测试。

## 7. 结论

站点目前是一个 **E-E-A-T 主体已对齐、结构完整、法律层齐全的 Phase 1/样本平台**。它已经能作为演示和内部审阅产物使用；在 55 条 sample 被真实记录替换之前，不应作为生产肽类资料库或采购决策依据上线。
