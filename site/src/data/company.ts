import { SITE } from './site';

export const COMPANY = {
  legalName: SITE.legalName,
  legalNameZh: SITE.legalNameZh,
  uscc: SITE.uscc,
  address: SITE.address,
  founded: SITE.founded,
  verificationUrl: SITE.verificationUrl,
};

export interface CompanySource {
  label: string;
  publisher: string;
  date: string;
  url: string;
  supports: string;
  type: string;
}

export interface FdaImportAlertRecord {
  label: string;
  url: string;
  publisher: string;
  date: string;
  supports: string;
  type: string;
  agency: string;
  alertNumber: string;
  title: string;
  alertType: string;
  entityListed: string;
  listedDate: string;
  addressOnRecord: string;
  platformAddress: string;
  productCategories: string[];
  productDescriptions: string[];
  pagePublishedDate: string;
  statusAsOfVerification: string;
  verificationDate: string;
  scopeLimits: string;
}

export const FDA_IMPORT_ALERT: FdaImportAlertRecord = {
  label: 'FDA Import Alert 66-79',
  url: 'https://www.accessdata.fda.gov/cms_ia/importalert_1174.html',
  publisher: 'U.S. Food and Drug Administration',
  date: 'Page published 14 December 2026; entry published 15 October 2025',
  supports:
    'Documents a public FDA import-alert listing carrying the operator’s exact legal name at an address whose wording differs; it supports no positive recognition, product approval, facility inspection finding, GMP certification or marketing authorization.',
  type: 'Public regulatory listing (Import Alert / DWPE)',
  agency: 'U.S. Food and Drug Administration (FDA)',
  alertNumber: '66-79',
  title: 'Detention Without Physical Examination of Drugs From Foreign Establishments Refusing FDA Inspection',
  alertType: 'Detention Without Physical Examination (DWPE)',
  entityListed: 'Sichuan Jisheng Biopharmaceutical Co., Ltd',
  listedDate: '10/15/2025 (15 October 2025)',
  addressOnRecord: 'No. 3 Jianye Road, Shizhong District, Leshan, Sichuan CHINA',
  platformAddress: COMPANY.address,
  productCategories: ['54-D', '54-E', '54-F', '54-G', '54-I', '55', '56', '58', '60', '61', '62', '63', '64', '65', '66'],
  productDescriptions: ['All Drug and Drug Products', 'Human and Animal Drugs'],
  pagePublishedDate: '12/14/2026 (14 December 2026)',
  statusAsOfVerification: 'Still listed on Import Alert 66-79 as of 2026-12-17; the FDA page showed a published date of 12/14/2026.',
  verificationDate: '2026-12-17',
  scopeLimits:
    'Public import-alert listing only. It is not a product-specific finding that every product is defective, not a facility inspection result, GMP certification or marketing authorization, and not a blanket prohibition on every business activity. The legal-name match is exact, but the address wording differs and requires reconciliation before treating the addresses as identical.',
};

// Company-level records carried over from the Jisheng verification ledger.
// These support the legal entity and company-level recognitions only; they do
// not assert a product approval, a batch result or a site-specific GMP scope.
export const COMPANY_SOURCES: CompanySource[] = [
  {
    label: 'Administrative permit record — plant and supporting facilities project',
    publisher: 'Leshan High-tech Zone New City Construction Bureau',
    date: '25 November 2025',
    url: 'https://gxq.leshan.gov.cn/gxq/zxgk/92337854/27425f71ffa34179953aaef47/52f14a0947d49f809568d8e35f9c.xls',
    supports: 'Legal entity name and Unified Social Credit Code 91511100337840136D appear together in a public construction-permit record.',
    type: 'Primary government record',
  },
  {
    label: '2026 Leshan environmental regulatory key-unit list',
    publisher: 'Leshan Municipal People’s Government',
    date: '2026',
    url: 'https://www.leshan.gov.cn/lsswszf/gsgg/92337822/788308761129029/rBoA12nGKkGAEIF6AAB8XzGm3cU71.xlsx',
    supports: 'Listed as a water-environment key discharge unit in the chemical pharmaceutical API manufacturing category (industry code 2710), with the same Unified Social Credit Code.',
    type: 'Primary government record',
  },
  {
    label: 'Jisheng selected for the eighth national “little giant” list',
    publisher: 'Leshan High-tech Zone Management Committee',
    date: '26 October 2026',
    url: 'https://gxq.leshan.gov.cn/gxq/scdt/863605225107525.html',
    supports: 'The company was selected for the eighth batch of national specialised and sophisticated “little giant” enterprises; the release states it was founded in 2015 in Leshan High-tech Zone.',
    type: 'Government news release',
  },
  {
    label: 'Sichuan 2024 high-tech enterprise filing list, third batch',
    publisher: 'Sichuan Provincial Department of Science and Technology',
    date: '10 January 2025',
    url: 'https://kjt.sc.gov.cn/kjt/gstz/2025/1/10/4a9dddb25fe84d438333119992bd6fe4/files/%E9%99%84%E4%BB%B61-3.pdf',
    supports: 'Sichuan Jisheng Biopharmaceutical Co., Ltd. is listed with high-tech enterprise certificate number GR202451001938.',
    type: 'Official government list',
  },
  {
    label: 'Jisheng passes review and receives a new Sichuan gazelle enterprise certificate',
    publisher: 'Leshan High-tech Zone Management Committee',
    date: '17 November 2026',
    url: 'https://gxq.leshan.gov.cn/gxq/news/871389274796165.html',
    supports: 'Certificate SCDL20260361, valid for three years, following a 2026 review; the release states first recognition in September 2022.',
    type: 'Government news release',
  },
  {
    label: 'Drug production enterprise record — Sichuan Jisheng',
    publisher: 'PharnexCloud industry database',
    date: 'Accessed 11 December 2026',
    url: 'https://www.pharnexcloud.com/data/scqy_6e8b8489e6851e09518be364389f65a4.html',
    supports: 'Lists production licence Chuan 20250647, issued 2 June 2026, valid to 4 September 2030, at No. 3 Jianye Avenue, Leshan High-tech Zone; licensed scope: eptifibatide API for registration filing use only.',
    type: 'Industry database',
  },
  {
    label: '2022 proposed Sichuan gazelle enterprise filing list',
    publisher: 'Sichuan Provincial Department of Science and Technology',
    date: '30 December 2022',
    url: 'https://kjt.sc.gov.cn/kjt/notice/2022/12/30/06513a06760f4cddb043d762fcc2b3f8.shtml',
    supports: 'The company appears in the 2022 proposed gazelle enterprise list under the Leshan Science and Technology Bureau.',
    type: 'Official government list',
  },
  {
    label: '2023 Sichuan provincial enterprise technology center proposed list',
    publisher: 'Sichuan Provincial Department of Economy and Information Technology',
    date: '17 July 2023',
    url: 'https://jxt.sc.gov.cn/scjxt/ggtz/2023/7/17/b86a81f2447c4ed9af1da56ae84496e6/files/%E9%99%84%E4%BB%B6%EF%BC%9A2023%E5%B9%B4%E5%9B%9B%E5%B7%9D%E7%9C%81%E4%BC%81%E4%B8%9A%E6%8A%80%E6%9C%AF%E4%B8%AD%E5%BF%83%E6%8B%9F%E8%AE%A4%E5%AE%9A%E5%90%8D%E5%8D%95.xlsx',
    supports: 'The company is listed in the 2023 proposed provincial enterprise technology center list in the medicine and health field.',
    type: 'Official government list',
  },
  {
    label: 'Drug production licensing information index',
    publisher: 'Sichuan Medical Products Administration',
    date: 'Accessed 11 December 2026',
    url: 'https://yjj.sc.gov.cn/scyjj/c103176/yhsc.shtml',
    supports: 'The regulator publishes drug production licensing notices; this is the primary route for checking a current production licence rather than relying on a static website statement.',
    type: 'Primary government record',
  },
  {
    label: 'Leshan High-tech Zone innovation and advanced-manufacturing report',
    publisher: 'Leshan High-tech Zone Management Committee',
    date: '9 April 2026',
    url: 'https://gxq.leshan.gov.cn/gxq/news/1717d8d04bff43b0acbc6158f.html',
    supports: 'The report describes the Leshan operation as a peptide manufacturing base and reports company figures including 80 patents and 2025 output above RMB 500 million; these are company-reported figures in a government news release.',
    type: 'Government news release',
  },
];
