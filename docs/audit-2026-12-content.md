# peptidesapi.co — 资料库内容深度审计

**审计对象：** 本地 `site/dist` 构建，2026-12-17 13:17 CST，102 个 HTML 页面。
**未线上抓取：** `peptidesapi.co` 当前未解析/未部署，本报告不得当作线上实测结果。
**审计口径：** 七维站点内容审计 + 数据/证据链专项；分数只用于定位，不是上线许可。

## 1. 结论

**生产发布判定：BLOCKED（内容/合规未达到生产条件）。**
**Phase 1 样本库判定：结构与数据模型可用，但证据链不足，状态为 REPAIR。**

结构层是干净的：标题、描述、H1、canonical、内部断链、实体 ID 和 JSON-LD 基础检查全部通过。
真正的短板是：64 条记录中 0 条 `verified`、55 条 `sample`、35 条只有无 URL 的内部来源；Market 门户 15 页没有任何外部来源链接；法律/隐私页 0 个；RFQ 收集联系方式却没有隐私告知。

## 2. 量化总表

| 维度 | 权重 | 得分 | 关键证据 |
|---|---:|---:|---|
| 完整度 | 15% | 55 | 102 页；无 404；法律页 0/7；OG image 4/102；orphan 仅 `/admin/`（有意 noindex） |
| SEO | 20% | 78 | title/description 越界 0，重复 0，H1 异常 0，canonical 缺失 0，内部断链 0；BreadcrumbList 72/102 |
| AIO | 15% | 40 | llms 95/101 个 sitemap URL，缺 6 个全局页；markdown sidecar 0；FAQPage 0；明确立场 0/102 |
| 数据一致性 | 15% | 70 | 64 entities / 134 relationships；重名 0、重复标识符 0、悬空 related 0；但 55 sample、35 仅内部来源 |
| 原创性 | 15% | 65 | 5-gram 过线对 1 对（0.123）；但大量实体页为共享字段模板，知识文章 8 篇为编辑稿 |
| 主观见解 | 10% | 0 | `site-audit.py` 统计有明确立场的页面 0/102；知识文章有边界判断，但没有可归属的 `In our view` 段落 |
| 内容深度 | 10% | 35 | data 中位 190 词、tech 178、research 159、market 170；knowledge 中位 595 词 |

加权结果约 **53.6 / 100**。这个分数的主要扣分来自**证据/深度/生产合规**，不是排版或 metadata。

## 3. 正面项（已达标）

- 102 个 HTML，101 个 indexable，101 个 sitemap URL；搜索索引 72 条（64 entities + 8 knowledge notes）。
- Title 中位 41，description 中位 151；Title/Description 越界 0，重复 0，H1 不为 1 的页面 0，canonical 缺失 0。
- 内部断链 0；所有实体的 related 目标存在；实体重名 0；跨实体重复 CAS/CID/PMID/NCT 标识符 0。
- 64 条实体每条至少有 1 个来源引用；8 篇知识文章每篇有来源；无 `TODO`、`Review build`、`Review copy`、brief/prompt 泄漏等公开内部语言。
- 10 个外部来源域名，66 个外链元素，13 个唯一外链 URL；PubMed、ClinicalTrials、ICH、EMA 源均有实际外链。
- 只有 1 对 5-gram 相似度高于 0.12（`/data/` 对 `/knowledge/`，0.123），没有内容复制对。

## 4. 关键发现

### P0 — 生产阻断

1. **样本状态未退出：** 64 条实体中 `sample` 55 条、`partially_verified` 9 条、`verified` 0 条。55/64 = 85.9%。首页、门户页、搜索页和 `llms.txt` 均明确标注 sample；作为演示库可以，作为生产产品库不能发布。
2. **法律/隐私页缺失：** site 只有 `about`、`sources`、`contact`，没有 `privacy`、`terms`、`cookies`、`accessibility`、`disclaimer`、`compliance`、`declarations`。RFQ 页面收集 `contact_email`、姓名、公司、应用和目的地，却没有隐私告知或条款链接；这是 B2B API 平台的上线阻断项。
3. **证据链偏薄：** 35 条记录只引用 `SRC-INTERNAL`，该来源无 URL，只有“演示记录”说明；Market 门户 15 页有 0 个外部来源链接；全部来源注册表只有 9 条。`site-audit.py` 报 102/102 页有外部链接是把自己的 `peptidesapi.co` 链接也算进去；剔除自有域后只有 38/101 页有真实外链，66 个元素、13 个唯一 URL、10 个域名。
4. **来源不是记录级深链：** 9 个 source registry 的 URL 多数是门户首页（PubChem、ChEMBL、DrugBank、UniProt、PubMed、ClinicalTrials 根域名）；实体页没有 PubChem CID/ChEMBL ID/PMID/NCT 的直达链接与 locator 字段。读者无法从记录一键回到支持该字段的具体页面。
5. **一处来源链接实际不可解析：** `KN-000006` 的 `https://eu-GMP.ema.europa.eu/` DNS 不解析；正确入口应指向 EMA 的 EudraGMDP 公共页面。DrugBank 403、EMA 429、FDA 404 是机器访问拦截/防爬形态，不能直接判死链，需用浏览器或来源标题确认。

### P1 — 内容质量/信任问题

6. **样本页深度不足：** data 中位 190 词、tech 178 词、research 159 词、market 170 词；最低页面仅 86–126 词（如 `/market/signals/`、`/research/patents/`）。实体页主要是短字段表，缺少“这个值说明什么 / 什么情况下不能用 / 下一步查什么”的决策段。知识库中位 595 词是当前最厚的内容区。
7. **页面元数据缺口：** OG image 只有 4/102（四个 portal 首页）；其余 98 页无 `og:image`；`Organization` JSON-LD 没有 `logo` 字段。`site-audit.py` 还统计 30 页无 `BreadcrumbList`（所有 portal、collection index 与静态页）。
8. **`llms.txt` 覆盖差 6 个全局页：** 当前覆盖 95/101 sitemap URL，缺 `https://peptidesapi.co/`、`/about/`、`/contact/`、`/knowledge/`、`/rfq/`、`/search/`。这 6 页不是集合详情，但属于可索引的全局入口。
9. **实体化学字段需复核：** 例如 Oxytocin 的 `Sequence` 写成 `CYIQNCPLG`，未写 C 端酰胺（其分子式对应酰胺化形式）；Semaglutide 的 31 残基序列字符串没有体现 position-2 Aib 与 Lys26 的脂化修饰；Liraglutide 的 `Lys(1)` 记法和 Eptifibatide 的 `CXGDWPC` 中的 `X` 都不是通用标准序列记法。样本页可以保留简化记法，但必须显式标注“simplified notation / modification omitted”，否则读者会把不完整序列当完整身份。
10. **叙事状态不一致：** `about.astro` 写 “Phase 1 status”，`README` 写 “Phase 2–5 data slices”；上线前需要统一为当前版本，不应把内部阶段词作为公开状态。
11. **文档与实现不一致（信任层）：** `docs/SECURITY_MODEL.md` 写密码哈希为 bcrypt/argon2，实际 `api/src/auth.ts` 使用 scrypt；文档声称登录/RFQ 限速、CSRF token，当前 API 中未实现这些控制。即使本轮审计聚焦内容，这也是平台可信度/上线前需要修正的声明。

### P2 — AIO/内容增强

12. **结构化数据缺口：** `FAQPage` 0，`TechArticle` 0，`Article` 8（仅 knowledge 文章）；没有 FAQ 段落或 FAQ schema；AIO 只能依赖 `WebPage`/`DefinedTerm`。
13. **无 markdown sidecar：** 102 HTML，0 个 `index.md`；`llms.txt` 是唯一机器入口。若目标是 AI 检索引用，需补按页面生成的 markdown 侧车和 alternate 声明。
14. **主观见解缺失：** 0/102 页被 `site-audit.py` 识别为有明确立场。现有文章有“边界/判断”但没有 `In our view` 式可归属段落；如果坚持“编辑型情报平台”定位，建议每篇知识文章补 60–90 词观点块，而不是给实体页硬塞观点。
15. **缺少 404 页面：** `dist/404.html` 不存在；站点被索引后错误 URL 需要自定义 404。`sitemap-0.xml`/`sitemap-index.xml` 的脚本 MISSING 不是缺陷——本站使用自定义 `sitemap.xml`，`robots.txt` 指向它；报告里不应按默认命名误判。

## 5. 优先修复清单（按加权增益）

1. **P0｜补法律与隐私 suite（7 页）**：privacy / terms / cookies / accessibility / disclaimer / compliance / declarations；并在 RFQ 表单与 contact 页加隐私/条款链接。需要业主提供法定主体、地址、联系邮箱、数据处理/保留口径；不能凭空写公司身份。预估加权增益：+5 到 +8。
2. **P0｜清理样本生产状态**：发布前将 55 条 sample、9 条 partially_verified 替换成有记录级来源的记录，或把 sample 数据从可索引 sitemap/llms 中移除。至少先处理 35 条只引用 `SRC-INTERNAL` 的记录。预估增益：+8 到 +12。
3. **P1｜把来源做成深链与 locator**：按实体把 PubChem CID、ChEMBL ID、PMID、NCT、UniProt、FDA/EMA 官方页面变成可直接到达的 URL；`entity_sources.locator` 存具体表/段落/记录号；修复 EudraGMDP 链接。预估增益：+4 到 +6。
4. **P1｜复核并改写化学字段**：Oxytocin 酰胺化、Semaglutide Aib/脂化、Liraglutide 记法、Eptifibatide `X` 含义；先给出处再改字段，或明确写 `simplified notation — see sources`。预估增益：+2 到 +4。
5. **P1｜补技术完整性**：新增 `404`；给 98 页补默认 OG image（1200×630 PNG/JPEG）并给 `Organization` 加 logo；给 portal/collection/static 页面补 BreadcrumbList；`llms.txt` 补 6 个全局入口。预估增益：+3 到 +5。
6. **P2｜把知识库做成可引用内容**：为每篇知识文章补 `In our view` 60–90 词（推荐 + 理由 + 例外），并视需要补 FAQ 段落/`FAQPage`；不要在实体数据页硬塞观点。预估增益：+2 到 +5。
7. **P2｜加厚实体页与 Market**：每个实体至少补一个“为什么重要 / 限制 / 下一步”小节；Market 先补可核实的外部来源，否则不要把 sample manufacturer/supplier 当 directory。预估增益：+3 到 +6。
8. **P2｜统一文档口径**：修 SECURITY_MODEL 的 scrypt/argon2 不一致，并明确 rate limit/CSRF 是待实现还是已实现；上线前以最保守的真实状态为准。预估增益：信任维度 +1 到 +2，避免审查时自相矛盾。

## 6. 本次审计基线

本轮审计先记录了未修复的基线，站点修复单独提交。以下为修复后的复测。

## 7. 修复后复测（Round 1）

已完成并验证：

| 指标 | 修复前 | 修复后 |
|---|---:|---:|
| HTML 页面 | 102 | 109（另含 `404.html`） |
| indexable / sitemap | 101 / 101 | 108 / 108 |
| BreadcrumbList | 72/102 | 109/109 |
| `og:image` 覆盖 | 4/102 | 109/109 |
| Organization logo | 缺失 | 109/109 含 `ImageObject` |
| llms.txt 对 sitemap 覆盖 | 95/101 | 108/108（集合差为空） |
| `In our view` 立场页 | 0 | 8 篇知识文章（编辑内容 8/8） |
| `FAQPage` | 0 | 8 篇知识文章 |
| markdown sidecar | 0 | 8 篇知识文章（`/knowledge/*/index.md`） |
| 法律/隐私页 | 0/7 | 7/7（privacy、terms、cookies、accessibility、disclaimer、compliance、declarations） |
| 404 页面 | 缺失 | 已生成 `404.html` |
| 内链断链 | 0 | 0 |
| 标题/描述越界、重复 | 0 | 0 |
| 记录级来源深链 | 多数为门户首页 | 6 molecules、3 targets、4 trials、3 publications 使用记录级 URL |
| `eu-GMP.ema.europa.eu` 死链接 | 存在 | 已换为 EudraGMDP 官方入口 |
| Operator identity | 无 | Sichuan Jisheng Biopharmaceutical Co., Ltd. · USCC 91511100337840136D · Leshan address; Organization schema/address/legalName/sameAs |
| 化学序列字段 | 存在简写/缺修饰 | Oxytocin / Semaglutide / Liraglutide / Eptifibatide 已补足或明确记法 |

仍未关闭（预计下一轮或需业主输入）：

- 55 条 `sample` 记录与 35 条仅 `SRC-INTERNAL` 来源；这是真实数据替换问题，不能用改写标签解决。
- 7 页法律 suite 已建立，但正式法定主体、地址、注册号和司法辖区仍需业主确认；当前页面明确说明未断言该信息。
- `FAQPage` 与 markdown sidecar 已在 8 篇知识文章落地；其余 101 个 HTML 页面仍无 sidecar，属于下一轮 AIO 增强。
- Market 门户仍是 sample companies/suppliers/sites，0 个外部来源链接。
- API 已加单实例内存限速与 Origin 校验；生产多实例需共享限速存储，专用 CSRF token 仍待补。

基线报告用于对照，不应把 Round 1 之后的数字反填到前面的基线表格。
