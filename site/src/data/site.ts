export const SITE = {
  name: 'peptidesapi.co',
  title: 'Peptides API Intelligence',
  description:
    'A B2B intelligence platform for peptide molecules, research, manufacturing technology and the global supplier ecosystem, operated by Sichuan Jisheng Biopharmaceutical Co., Ltd.',
  url: 'https://peptidesapi.co',
  email: 'info@peptidesapi.co',
  legalName: 'Sichuan Jisheng Biopharmaceutical Co., Ltd.',
  legalNameZh: '四川吉晟生物医药有限公司',
  uscc: '91511100337840136D',
  address: 'No. 3 Jianye Avenue, High-tech Zone, Leshan, Sichuan 614000, China',
  addressZh: '四川省乐山市高新区建业大道3号，邮编 614000',
  founded: 2015,
  verificationUrl: 'https://chinapeptidesapi.com/company-verification/',
  updated: '2026-12-15',
};

export const CONTACT_EMAILS = [
  {
    address: 'info@peptidesapi.co',
    role: 'General information',
    scope: 'Editorial questions, sources, record corrections, partnerships and general enquiries.',
    contactType: 'general information',
  },
  {
    address: 'sales@peptidesapi.co',
    role: 'Commercial & RFQ',
    scope: 'Quotations, product specifications, quantity ranges and destination-market routing.',
    contactType: 'sales',
  },
  {
    address: 'admin@peptidesapi.co',
    role: 'Administration, privacy & legal',
    scope: 'Privacy requests, legal notices, accessibility reports and platform administration.',
    contactType: 'administrative',
  },
];

export type PortalKey = 'data' | 'research' | 'tech' | 'market';

export type CollectionKey =
  | 'molecules'
  | 'products'
  | 'modifications'
  | 'quality'
  | 'documents'
  | 'regulatory'
  | 'targets'
  | 'publications'
  | 'trials'
  | 'patents'
  | 'processes'
  | 'materials'
  | 'equipment'
  | 'methods'
  | 'manufacturers'
  | 'sites'
  | 'signals'
  | 'suppliers';

export interface PortalDefinition {
  key: PortalKey;
  code: string;
  name: string;
  host: string;
  accent: string;
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  metaDescription: string;
  collections: CollectionKey[];
  illustration: string;
}

export const PORTALS: Record<PortalKey, PortalDefinition> = {
  data: {
    key: 'data',
    code: 'DATA',
    name: 'Molecule & API Database',
    host: 'data.peptidesapi.co',
    accent: '#155e9c',
    eyebrow: '01 / DATA',
    seoTitle: 'DATA — Peptide Molecule & API Database (CAS/Sequence)',
    title: 'Peptide molecule identity, API products and regulatory records.',
    description:
      'A structured reference layer for peptide molecules, commercial API entries, quality attributes and public regulatory signals. Identity is separated from specification, and specification from batch evidence.',
    metaDescription:
      'Peptide molecule identity, API product records, modifications, quality attributes and regulatory records.',
    collections: ['molecules', 'products', 'modifications', 'quality', 'documents', 'regulatory'],
    illustration: '/assets/illustrations/data/molecular-record.svg',
  },
  research: {
    key: 'research',
    code: 'RESEARCH',
    name: 'Research & Development Database',
    host: 'research.peptidesapi.co',
    accent: '#0f6b64',
    eyebrow: '02 / RESEARCH',
    seoTitle: 'RESEARCH — Peptide Targets, Trials & Publications',
    title: 'Peptide research: targets, trials, publications and patents.',
    description:
      'Research context for peptide programs: biological targets, registry-level clinical development, publication metadata and patents with explicit evidence boundaries.',
    metaDescription:
      'Peptide research records: targets, clinical trials, publications and patents, with registry status separated.',
    collections: ['targets', 'publications', 'trials', 'patents'],
    illustration: '/assets/illustrations/research/target-landscape.svg',
  },
  tech: {
    key: 'tech',
    code: 'TECH',
    name: 'Manufacturing & Materials Database',
    host: 'tech.peptidesapi.co',
    accent: '#9b5b22',
    eyebrow: '03 / TECH',
    seoTitle: 'TECH — Peptide Manufacturing: Process, Materials, Equipment',
    title: 'Peptide manufacturing: how peptides are made and controlled.',
    description:
      'Manufacturing processes, raw materials, equipment and analytical technologies. Material identity is kept separate from process qualification; conceptual workflows are not manufacturing instructions.',
    metaDescription:
      'Peptide manufacturing processes, raw materials, equipment and analytical methods, with qualification limits.',
    collections: ['processes', 'materials', 'equipment', 'methods'],
    illustration: '/assets/illustrations/tech/peptide-synthesis-vessel.svg',
  },
  market: {
    key: 'market',
    code: 'MARKET',
    name: 'Industry & Supplier Intelligence',
    host: 'market.peptidesapi.co',
    accent: '#3d6b46',
    eyebrow: '04 / MARKET',
    seoTitle: 'MARKET — Peptide Manufacturers, CDMOs & Supplier Signals',
    title: 'Peptide manufacturers, CDMOs and the supplier ecosystem.',
    description:
      'Company and site records, capability categories and public procurement signals. Manufacturers, distributors, agents and service providers are distinct categories; public demand is labelled separately from inferred opportunity.',
    metaDescription:
      'Peptide manufacturers, CDMO sites, suppliers and procurement signals, with company categories separated.',
    collections: ['manufacturers', 'sites', 'suppliers', 'signals'],
    illustration: '/assets/illustrations/market/supply-network.svg',
  },
};

export const PORTAL_ORDER: PortalKey[] = ['data', 'research', 'tech', 'market'];

export const COLLECTIONS: Record<
  CollectionKey,
  { portal: PortalKey; label: string; singular: string; prefix: string; description: string }
> = {
  molecules: {
    portal: 'data',
    label: 'Molecules',
    singular: 'Molecule',
    prefix: 'MOL-',
    description: 'Chemical identity, sequence, formula and cross-database relationships.',
  },
  products: {
    portal: 'data',
    label: 'API products',
    singular: 'API product',
    prefix: 'API-',
    description: 'Commercial API entries linked to a molecule. Catalogue specifications are not batch COA results.',
  },
  modifications: {
    portal: 'data',
    label: 'Modifications',
    singular: 'Modification',
    prefix: 'MOD-',
    description: 'Documented chemical modifications and their structural purpose.',
  },
  quality: {
    portal: 'data',
    label: 'Quality records',
    singular: 'Quality record',
    prefix: 'QAL-',
    description: 'Specification, analytical and batch-result records with a record kind; a catalogue value is not a batch COA.',
  },
  documents: {
    portal: 'data',
    label: 'Documents',
    singular: 'Document',
    prefix: 'DOC-',
    description: 'Document metadata and visibility states. Restricted files are not exposed as public downloads.',
  },
  regulatory: {
    portal: 'data',
    label: 'Regulatory records',
    singular: 'Regulatory record',
    prefix: 'REG-',
    description: 'Authority-scoped public records and guidance references. A filing is not an approval.',
  },
  targets: {
    portal: 'research',
    label: 'Targets',
    singular: 'Target',
    prefix: 'TGT-',
    description: 'Protein and gene targets associated with peptide research.',
  },
  publications: {
    portal: 'research',
    label: 'Publications',
    singular: 'Publication',
    prefix: 'PUB-',
    description: 'Publication metadata with DOI/PMID references.',
  },
  trials: {
    portal: 'research',
    label: 'Clinical trials',
    singular: 'Clinical trial',
    prefix: 'TRIAL-',
    description: 'Registry records with sponsor, phase, status and indication scope.',
  },
  patents: {
    portal: 'research',
    label: 'Patents',
    singular: 'Patent',
    prefix: 'PAT-',
    description: 'Patent records and claimed subject matter. Publication is not a freedom-to-operate conclusion.',
  },
  processes: {
    portal: 'tech',
    label: 'Processes',
    singular: 'Process',
    prefix: 'PROC-',
    description: 'Synthesis, cleavage, purification, isolation and scale-up processes.',
  },
  materials: {
    portal: 'tech',
    label: 'Materials',
    singular: 'Material',
    prefix: 'MAT-',
    description: 'Amino acid derivatives, resins, reagents, solvents, purification and formulation materials.',
  },
  equipment: {
    portal: 'tech',
    label: 'Equipment',
    singular: 'Equipment',
    prefix: 'EQP-',
    description: 'Synthesis, chromatography, drying and analytical equipment categories.',
  },
  methods: {
    portal: 'tech',
    label: 'Analytical methods',
    singular: 'Analytical method',
    prefix: 'MET-',
    description: 'Chromatography, mass spectrometry, amino-acid analysis and other analytical technologies.',
  },
  manufacturers: {
    portal: 'market',
    label: 'Companies',
    singular: 'Company',
    prefix: 'MFR-',
    description: 'Manufacturers, CDMOs, suppliers, service providers and equipment organisations.',
  },
  sites: {
    portal: 'market',
    label: 'Sites',
    singular: 'Manufacturing site',
    prefix: 'SITE-',
    description: 'Named manufacturing, laboratory or warehouse sites, separated from the legal manufacturer record.',
  },
  suppliers: {
    portal: 'market',
    label: 'Suppliers',
    singular: 'Supplier',
    prefix: 'SUP-',
    description: 'Distributors, agents, reagent suppliers and service providers, kept distinct from API manufacturers.',
  },
  signals: {
    portal: 'market',
    label: 'Procurement signals',
    singular: 'Signal',
    prefix: 'SIG-',
    description: 'Publicly announced demand, direct inquiries and inferred opportunities, clearly distinguished.',
  },
};

export const COLLECTIONS_BY_PORTAL: Record<PortalKey, CollectionKey[]> = {
  data: PORTALS.data.collections,
  research: PORTALS.research.collections,
  tech: PORTALS.tech.collections,
  market: PORTALS.market.collections,
};

export function portalPath(portal: PortalKey): string {
  return `/${portal}/`;
}

export function collectionPath(portal: PortalKey, collection: CollectionKey): string {
  return `/${portal}/${collection}/`;
}

export function recordPath(portal: PortalKey, collection: CollectionKey, id: string): string {
  return `/${portal}/${collection}/${id}/`;
}
