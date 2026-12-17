import {
  COLLECTIONS,
  type CollectionKey,
  type PortalKey,
  recordPath,
} from './site';

export type Verification = 'verified' | 'partially_verified' | 'unverified' | 'sample';

export interface SourceRef {
  id: string;
  label: string;
  type: string;
  url?: string;
  accessed: string;
  note?: string;
}

export interface Entity {
  id: string;
  collection: CollectionKey;
  portal: PortalKey;
  name: string;
  kicker?: string;
  summary: string;
  identifiers: { label: string; value: string }[];
  fields: { label: string; value: string }[];
  verification: Verification;
  updated: string;
  sources: SourceRef[];
  related: { id: string; label: string }[];
}

export const SOURCES: Record<string, SourceRef> = {
  pubchem: {
    id: 'SRC-PUBCHEM',
    label: 'PubChem',
    type: 'Scientific database',
    url: 'https://pubchem.ncbi.nlm.nih.gov/',
    accessed: '2026-12-15',
  },
  chembl: {
    id: 'SRC-CHEMBL',
    label: 'ChEMBL',
    type: 'Scientific database',
    url: 'https://www.ebi.ac.uk/chembl/',
    accessed: '2026-12-15',
  },
  drugbank: {
    id: 'SRC-DRUGBANK',
    label: 'DrugBank',
    type: 'Scientific database',
    url: 'https://go.drugbank.com/',
    accessed: '2026-12-15',
  },
  uniprot: {
    id: 'SRC-UNIPROT',
    label: 'UniProt',
    type: 'Scientific database',
    url: 'https://www.uniprot.org/',
    accessed: '2026-12-15',
  },
  pubmed: {
    id: 'SRC-PUBMED',
    label: 'PubMed',
    type: 'Scientific index',
    url: 'https://pubmed.ncbi.nlm.nih.gov/',
    accessed: '2026-12-15',
  },
  clinicaltrials: {
    id: 'SRC-CT',
    label: 'ClinicalTrials.gov',
    type: 'Clinical trial registry',
    url: 'https://clinicaltrials.gov/',
    accessed: '2026-12-15',
  },
  emaPeptide: {
    id: 'SRC-EMA-PEPTIDE',
    label: 'EMA — Guideline on the development and manufacture of synthetic peptides',
    type: 'Regulatory guidance',
    url: 'https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-development-manufacture-synthetic-peptides_en.pdf',
    accessed: '2026-12-15',
    note: 'Reference guidance; not an approval for any product.',
  },
  ichQ7: {
    id: 'SRC-ICH-Q7',
    label: 'ICH Q7 — GMP guide for active pharmaceutical ingredients',
    type: 'Regulatory guidance',
    url: 'https://database.ich.org/sites/default/files/Q7%20Guideline.pdf',
    accessed: '2026-12-15',
    note: 'Reference guidance; scope is API GMP.',
  },
  internal: {
    id: 'SRC-INTERNAL',
    label: 'Platform sample record',
    type: 'Internal editorial',
    accessed: '2026-12-15',
    note: 'Demonstration record; replace with a reviewed source before publication.',
  },
};

const at = (source: SourceRef, url: string): SourceRef => ({ ...source, url });

const sampleNote = 'Sample record for the Phase 1 foundation; verify before publication.';

export const ENTITIES: Entity[] = [
  // ── DATA: molecules ──────────────────────────────────────────────────────
  {
    id: 'MOL-000001',
    collection: 'molecules',
    portal: 'data',
    name: 'Oxytocin',
    kicker: 'Cyclic nonapeptide',
    summary:
      'A cyclic nonapeptide hormone used as a reference example for peptide identity, disulfide cyclisation and cross-database relationships.',
    identifiers: [
      { label: 'CAS', value: '50-56-6' },
      { label: 'Molecular formula', value: 'C43H66N12O12S2' },
      { label: 'Molecular weight', value: '1007.2 g/mol' },
      { label: 'PubChem CID', value: '439302' },
      { label: 'ChEMBL', value: 'CHEMBL395429' },
      { label: 'DrugBank', value: 'DB00107' },
    ],
    fields: [
      { label: 'Sequence', value: 'CYIQNCPLG-NH2 (disulfide Cys1–Cys6)' },
      { label: 'Peptide class', value: 'Cyclic nonapeptide; disulfide-linked' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/439302'), at(SOURCES.chembl, 'https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL395429'), at(SOURCES.drugbank, 'https://go.drugbank.com/drugs/DB00107')],
    related: [
      { id: 'API-000001', label: 'Oxytocin API — sample product record' },
      { id: 'TGT-000002', label: 'Oxytocin receptor (OXTR)' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },
  {
    id: 'MOL-000002',
    collection: 'molecules',
    portal: 'data',
    name: 'Teriparatide',
    kicker: 'Recombinant PTH analogue',
    summary:
      'A 34-residue parathyroid hormone analogue used as a reference example for recombinant peptide identity and target linkage.',
    identifiers: [
      { label: 'CAS', value: '52232-67-4' },
      { label: 'Molecular formula', value: 'C181H291N55O51S2' },
      { label: 'Molecular weight', value: '4118 g/mol' },
      { label: 'PubChem CID', value: '16133850' },
      { label: 'ChEMBL', value: 'CHEMBL525610' },
      { label: 'DrugBank', value: 'DB06285' },
    ],
    fields: [
      { label: 'Sequence', value: 'SVSEIQLMHNLGKHLNSMERVEWLRKKLQDVHNF' },
      { label: 'Peptide class', value: 'Linear 34-residue peptide; PTH analogue' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16133850'), at(SOURCES.chembl, 'https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL525610'), at(SOURCES.drugbank, 'https://go.drugbank.com/drugs/DB06285')],
    related: [
      { id: 'API-000002', label: 'Teriparatide API — sample product record' },
      { id: 'TGT-000003', label: 'PTH1 receptor (PTH1R)' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },
  {
    id: 'MOL-000003',
    collection: 'molecules',
    portal: 'data',
    name: 'Exendin-4',
    kicker: 'GLP-1 receptor agonist peptide',
    summary:
      'A 39-residue peptide used as a reference example for GLP-1 receptor research and API catalogue linkage.',
    identifiers: [
      { label: 'CAS', value: '141758-74-9' },
      { label: 'Molecular formula', value: 'C184H282N50O60S' },
      { label: 'Molecular weight', value: '4187 g/mol' },
      { label: 'PubChem CID', value: '56927919' },
    ],
    fields: [
      { label: 'Peptide class', value: 'Linear 39-residue peptide; GLP-1 receptor agonist' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/56927919')],
    related: [
      { id: 'API-000003', label: 'Exendin-4 API — sample product record' },
      { id: 'TGT-000001', label: 'GLP-1 receptor (GLP1R)' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },
  {
    id: 'MOL-000004',
    collection: 'molecules',
    portal: 'data',
    name: 'Liraglutide',
    kicker: 'Acylated GLP-1 analogue',
    summary:
      'A lipidated GLP-1 receptor agonist used as a reference example for sequence notation, lipidation and product linkage.',
    identifiers: [
      { label: 'CAS', value: '204656-20-2' },
      { label: 'Molecular formula', value: 'C172H265N43O51' },
      { label: 'Molecular weight', value: '3751 g/mol' },
      { label: 'PubChem CID', value: '16134956' },
      { label: 'ChEMBL', value: 'CHEMBL4084119' },
      { label: 'DrugBank', value: 'DB06655' },
    ],
    fields: [
      { label: 'Sequence notation', value: 'H-His-Ala-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Val-Ser-Ser-Tyr-Leu-Glu-Gly-Gln-Ala-Ala-Lys(palmitoyl-γGlu)-Glu-Phe-Ile-Ala-Trp-Leu-Val-Arg-Gly-Arg-Gly-OH' },
      { label: 'Peptide class', value: 'Acylated GLP-1 analogue; 31-residue peptide' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16134956'), at(SOURCES.chembl, 'https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4084119'), at(SOURCES.drugbank, 'https://go.drugbank.com/drugs/DB06655')],
    related: [
      { id: 'API-000004', label: 'Liraglutide API — sample product record' },
      { id: 'TGT-000001', label: 'GLP-1 receptor (GLP1R)' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'MOD-000003', label: 'Lipidation modification' },
    ],
  },
  {
    id: 'MOL-000005',
    collection: 'molecules',
    portal: 'data',
    name: 'Semaglutide',
    kicker: 'Long-acting GLP-1 analogue',
    summary:
      'A lipidated GLP-1 receptor agonist used as the primary demonstration record for cross-database linking across DATA, RESEARCH, TECH and MARKET.',
    identifiers: [
      { label: 'CAS', value: '910463-68-2' },
      { label: 'Molecular formula', value: 'C187H291N45O59' },
      { label: 'Molecular weight', value: '4114 g/mol' },
      { label: 'PubChem CID', value: '56843331' },
      { label: 'ChEMBL', value: 'CHEMBL2108724' },
      { label: 'DrugBank', value: 'DB13928' },
    ],
    fields: [
      { label: 'Sequence', value: 'H-His-Aib-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Val-Ser-Ser-Tyr-Leu-Glu-Gly-Gln-Ala-Ala-Lys(AEEA-AEEA-γGlu-C18 diacid)-Glu-Phe-Ile-Ala-Trp-Leu-Val-Arg-Gly-Arg-Gly-OH' },
      { label: 'Peptide class', value: 'Lipidated GLP-1 analogue; 31-residue peptide' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/56843331'), at(SOURCES.chembl, 'https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL2108724'), at(SOURCES.drugbank, 'https://go.drugbank.com/drugs/DB13928')],
    related: [
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
      { id: 'TGT-000001', label: 'GLP-1 receptor (GLP1R)' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'PUB-000001', label: 'Cardiovascular outcomes systematic review' },
      { id: 'PUB-000002', label: 'Endocrine comorbidities systematic review' },
      { id: 'TRIAL-000001', label: 'STEP 1 — semaglutide in overweight/obesity' },
      { id: 'TRIAL-000002', label: 'Tirzepatide versus semaglutide in type 2 diabetes' },
    ],
  },
  {
    id: 'MOL-000006',
    collection: 'molecules',
    portal: 'data',
    name: 'Eptifibatide',
    kicker: 'Cyclic heptapeptide',
    summary:
      'A cyclic peptide used as a reference example for disulfide-constrained identity and synthesis-route comparison.',
    identifiers: [
      { label: 'CAS', value: '188627-80-7' },
      { label: 'Molecular formula', value: 'C35H49N11O9S2' },
      { label: 'Molecular weight', value: '832.0 g/mol' },
      { label: 'PubChem CID', value: '448812' },
      { label: 'ChEMBL', value: 'CHEMBL1174' },
      { label: 'DrugBank', value: 'DB00063' },
    ],
    fields: [
      { label: 'Sequence', value: 'Mpr-Har-Gly-Asp-Trp-Pro-Cys-NH2 (cyclic)' },
      { label: 'Peptide class', value: 'Cyclic heptapeptide; disulfide-constrained' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/448812'), at(SOURCES.chembl, 'https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1174'), at(SOURCES.drugbank, 'https://go.drugbank.com/drugs/DB00063')],
    related: [
      { id: 'API-000006', label: 'Eptifibatide API — sample product record' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },

  {
    id: "MOL-000007",
    collection: 'molecules',
    portal: 'data',
    name: "Octreotide",
    kicker: "Somatostatin analogue",
    summary:
      "Cyclic octapeptide somatostatin analogue. A public identity record for Octreotide; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "83150-76-9"}, {"label": "Molecular formula", "value": "C49H66N10O10S2"}, {"label": "Molecular weight", "value": "1019.2 g/mol"}, {"label": "PubChem CID", "value": "448601"}, {"label": "InChIKey", "value": "DEQANNDTNATYII-OULOTJBUSA-N"}],
    fields: [{"label": "Peptide class", "value": "Cyclic octapeptide somatostatin analogue."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/448601')],
    related: [],
  },
  {
    id: "MOL-000008",
    collection: 'molecules',
    portal: 'data',
    name: "Goserelin",
    kicker: "GnRH analogue",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone analogue. A public identity record for Goserelin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "65807-02-5"}, {"label": "Molecular formula", "value": "C59H84N18O14"}, {"label": "Molecular weight", "value": "1269.4 g/mol"}, {"label": "PubChem CID", "value": "5311128"}, {"label": "InChIKey", "value": "BLCLNMBMMGCOAS-URPVMXJPSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone analogue."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/5311128')],
    related: [],
  },
  {
    id: "MOL-000009",
    collection: 'molecules',
    portal: 'data',
    name: "Leuprolide",
    kicker: "GnRH agonist",
    summary:
      "Synthetic nonapeptide gonadotropin-releasing hormone receptor agonist. A public identity record for Leuprolide; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "53714-56-0"}, {"label": "Molecular formula", "value": "C59H84N16O12"}, {"label": "Molecular weight", "value": "1209.4 g/mol"}, {"label": "PubChem CID", "value": "657181"}, {"label": "InChIKey", "value": "GFIJNRVAKGFPGQ-LIJARHBVSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic nonapeptide gonadotropin-releasing hormone receptor agonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/657181')],
    related: [],
  },
  {
    id: "MOL-000010",
    collection: 'molecules',
    portal: 'data',
    name: "Triptorelin",
    kicker: "GnRH agonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist. A public identity record for Triptorelin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "57773-63-4"}, {"label": "Molecular formula", "value": "C64H82N18O13"}, {"label": "Molecular weight", "value": "1311.4 g/mol"}, {"label": "PubChem CID", "value": "25074470"}, {"label": "InChIKey", "value": "VXKHXGOKWPXYNA-PGBVPBMZSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/25074470')],
    related: [],
  },
  {
    id: "MOL-000011",
    collection: 'molecules',
    portal: 'data',
    name: "Bivalirudin",
    kicker: "Thrombin inhibitor",
    summary:
      "Synthetic hirudin analogue used as a reference example for a 20-residue peptide anticoagulant. A public identity record for Bivalirudin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "128270-60-0"}, {"label": "Molecular formula", "value": "C98H138N24O33"}, {"label": "Molecular weight", "value": "2180.3 g/mol"}, {"label": "PubChem CID", "value": "16129704"}, {"label": "InChIKey", "value": "OIRCOABEOLEUMC-GEJPAHFPSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic hirudin analogue used as a reference example for a 20-residue peptide anticoagulant."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16129704')],
    related: [],
  },
  {
    id: "MOL-000012",
    collection: 'molecules',
    portal: 'data',
    name: "Desmopressin",
    kicker: "Vasopressin analogue",
    summary:
      "Synthetic vasopressin analogue used as a reference example for a modified nonapeptide. A public identity record for Desmopressin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "16679-58-6"}, {"label": "Molecular formula", "value": "C46H64N14O12S2"}, {"label": "Molecular weight", "value": "1068.2 g/mol"}, {"label": "PubChem CID", "value": "5311065"}, {"label": "InChIKey", "value": "NFLWUMRGJYTJIN-PNIOQBSNSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic vasopressin analogue used as a reference example for a modified nonapeptide."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/5311065')],
    related: [],
  },
  {
    id: "MOL-000013",
    collection: 'molecules',
    portal: 'data',
    name: "Calcitonin",
    kicker: "Calcium-regulating peptide",
    summary:
      "Peptide hormone used as a reference example for a calcitonin-family record; this is a public identifier record, not a product approval. A public identity record for Calcitonin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "9007-12-9"}, {"label": "Molecular formula", "value": "C151H226N40O45S3"}, {"label": "Molecular weight", "value": "3417.9 g/mol"}, {"label": "PubChem CID", "value": "118984394"}, {"label": "InChIKey", "value": "LDVRMNJZLWXJPL-GXQFRRLTSA-N"}],
    fields: [{"label": "Peptide class", "value": "Peptide hormone used as a reference example for a calcitonin-family record; this is a public identifier record, not a product approval."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/118984394')],
    related: [],
  },
  {
    id: "MOL-000014",
    collection: 'molecules',
    portal: 'data',
    name: "Glucagon",
    kicker: "Metabolic peptide hormone",
    summary:
      "29-residue peptide hormone used as a reference example for a metabolic peptide record and receptor context. A public identity record for Glucagon; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "9007-92-5"}, {"label": "Molecular formula", "value": "C153H225N43O49S"}, {"label": "Molecular weight", "value": "3482.7 g/mol"}, {"label": "PubChem CID", "value": "16132283"}, {"label": "InChIKey", "value": "MASNOZXLGMXCHN-ZLPAWPGGSA-N"}],
    fields: [{"label": "Peptide class", "value": "29-residue peptide hormone used as a reference example for a metabolic peptide record and receptor context."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16132283')],
    related: [],
  },
  {
    id: "MOL-000015",
    collection: 'molecules',
    portal: 'data',
    name: "Somatostatin",
    kicker: "Somatostatin family peptide",
    summary:
      "Cyclic tetradecapeptide used as a reference example for somatostatin-family research records. A public identity record for Somatostatin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "38916-34-6"}, {"label": "Molecular formula", "value": "C76H104N18O19S2"}, {"label": "Molecular weight", "value": "1637.9 g/mol"}, {"label": "PubChem CID", "value": "16129706"}, {"label": "InChIKey", "value": "NHXLMOGPVYXJNR-ATOGVRKGSA-N"}],
    fields: [{"label": "Peptide class", "value": "Cyclic tetradecapeptide used as a reference example for somatostatin-family research records."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16129706')],
    related: [],
  },
  {
    id: "MOL-000016",
    collection: 'molecules',
    portal: 'data',
    name: "Tirzepatide",
    kicker: "Dual GIP/GLP-1 agonist",
    summary:
      "A lipidated dual GIP/GLP-1 receptor agonist used as a reference example for a long-acting metabolic peptide record. A public identity record for Tirzepatide; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "2023788-19-2"}, {"label": "Molecular formula", "value": "C225H348N48O68"}, {"label": "Molecular weight", "value": "4813 g/mol"}, {"label": "PubChem CID", "value": "166567236"}, {"label": "InChIKey", "value": "BTSOGEDATSQOAF-MCNPHUAVSA-N"}],
    fields: [{"label": "Peptide class", "value": "A lipidated dual GIP/GLP-1 receptor agonist used as a reference example for a long-acting metabolic peptide record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/166567236')],
    related: [{"id": "TGT-000001", "label": "GLP-1 receptor (GLP1R)"}],
  },

  {
    id: "MOL-000017",
    collection: 'molecules',
    portal: 'data',
    name: "Cetrorelix",
    kicker: "GnRH antagonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor antagonist. A public identity record for Cetrorelix; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "120287-85-6"}, {"label": "Molecular formula", "value": "C70H92ClN17O14"}, {"label": "Molecular weight", "value": "1431.0 g/mol"}, {"label": "PubChem CID", "value": "25074887"}, {"label": "InChIKey", "value": "SBNPWPIBESPSIF-MHWMIDJBSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor antagonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/25074887')],
    related: [],
  },
  {
    id: "MOL-000018",
    collection: 'molecules',
    portal: 'data',
    name: "Degarelix",
    kicker: "GnRH antagonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor antagonist. A public identity record for Degarelix; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "214766-78-6"}, {"label": "Molecular formula", "value": "C82H103ClN18O16"}, {"label": "Molecular weight", "value": "1632.3 g/mol"}, {"label": "PubChem CID", "value": "16136245"}, {"label": "InChIKey", "value": "MEUCPCLKGZSHTA-XYAYPHGZSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor antagonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16136245')],
    related: [],
  },
  {
    id: "MOL-000019",
    collection: 'molecules',
    portal: 'data',
    name: "Abarelix",
    kicker: "GnRH antagonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor antagonist. A public identity record for Abarelix; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "183552-38-7"}, {"label": "Molecular formula", "value": "C72H95ClN14O14"}, {"label": "Molecular weight", "value": "1416.1 g/mol"}, {"label": "PubChem CID", "value": "16131215"}, {"label": "InChIKey", "value": "AIWRTTMUVOZGPW-HSPKUQOVSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor antagonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16131215')],
    related: [],
  },
  {
    id: "MOL-000020",
    collection: 'molecules',
    portal: 'data',
    name: "Lanreotide",
    kicker: "Somatostatin analogue",
    summary:
      "Cyclic octapeptide somatostatin analogue used as a reference example for a long-acting somatostatin-family record. A public identity record for Lanreotide; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "108736-35-2"}, {"label": "Molecular formula", "value": "C54H69N11O10S2"}, {"label": "Molecular weight", "value": "1096.3 g/mol"}, {"label": "PubChem CID", "value": "6918011"}, {"label": "InChIKey", "value": "PUDHBTGHUJUUFI-SCTWWAJVSA-N"}],
    fields: [{"label": "Peptide class", "value": "Cyclic octapeptide somatostatin analogue used as a reference example for a long-acting somatostatin-family record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/6918011')],
    related: [],
  },
  {
    id: "MOL-000021",
    collection: 'molecules',
    portal: 'data',
    name: "Pasireotide",
    kicker: "Somatostatin analogue",
    summary:
      "Cyclic hexapeptide somatostatin analogue used as a reference example for a somatostatin-receptor ligand record. A public identity record for Pasireotide; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "396091-73-9"}, {"label": "Molecular formula", "value": "C58H66N10O9"}, {"label": "Molecular weight", "value": "1047.2 g/mol"}, {"label": "PubChem CID", "value": "9941444"}, {"label": "InChIKey", "value": "VMZMNAABQBOLAK-DBILLSOUSA-N"}],
    fields: [{"label": "Peptide class", "value": "Cyclic hexapeptide somatostatin analogue used as a reference example for a somatostatin-receptor ligand record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/9941444')],
    related: [],
  },
  {
    id: "MOL-000022",
    collection: 'molecules',
    portal: 'data',
    name: "Terlipressin",
    kicker: "Vasopressin analogue",
    summary:
      "Synthetic vasopressin analogue used as a reference example for a peptide prodrug/vascular record. A public identity record for Terlipressin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "14636-12-5"}, {"label": "Molecular formula", "value": "C52H74N16O15S2"}, {"label": "Molecular weight", "value": "1227.4 g/mol"}, {"label": "PubChem CID", "value": "72081"}, {"label": "InChIKey", "value": "BENFXAYNYRLAIU-QSVFAHTRSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic vasopressin analogue used as a reference example for a peptide prodrug/vascular record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/72081')],
    related: [],
  },
  {
    id: "MOL-000023",
    collection: 'molecules',
    portal: 'data',
    name: "Atosiban",
    kicker: "Oxytocin antagonist",
    summary:
      "Synthetic oxytocin receptor antagonist used as a reference example for a modified nonapeptide record. A public identity record for Atosiban; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "90779-69-4"}, {"label": "Molecular formula", "value": "C43H67N11O12S2"}, {"label": "Molecular weight", "value": "994.2 g/mol"}, {"label": "PubChem CID", "value": "5311010"}, {"label": "InChIKey", "value": "VWXRQYYUEIYXCZ-OBIMUBPZSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic oxytocin receptor antagonist used as a reference example for a modified nonapeptide record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/5311010')],
    related: [],
  },
  {
    id: "MOL-000024",
    collection: 'molecules',
    portal: 'data',
    name: "Carbetocin",
    kicker: "Oxytocin analogue",
    summary:
      "Synthetic oxytocin analogue used as a reference example for a long-acting uterotonic peptide record. A public identity record for Carbetocin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "37025-55-1"}, {"label": "Molecular formula", "value": "C45H69N11O12S"}, {"label": "Molecular weight", "value": "988.2 g/mol"}, {"label": "PubChem CID", "value": "16681432"}, {"label": "InChIKey", "value": "NSTRIRCPWQHTIA-DTRKZRJBSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic oxytocin analogue used as a reference example for a long-acting uterotonic peptide record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/16681432')],
    related: [],
  },
  {
    id: "MOL-000025",
    collection: 'molecules',
    portal: 'data',
    name: "Gonadorelin",
    kicker: "GnRH agonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist. A public identity record for Gonadorelin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "33515-09-2"}, {"label": "Molecular formula", "value": "C55H75N17O13"}, {"label": "Molecular weight", "value": "1182.3 g/mol"}, {"label": "PubChem CID", "value": "638793"}, {"label": "InChIKey", "value": "XLXSAKCOAKORKW-AQJXLSMYSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/638793')],
    related: [],
  },
  {
    id: "MOL-000026",
    collection: 'molecules',
    portal: 'data',
    name: "Protirelin",
    kicker: "TRH analogue",
    summary:
      "Synthetic tripeptide thyrotropin-releasing hormone used as a reference example for a small hypothalamic peptide record. A public identity record for Protirelin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "24305-27-9"}, {"label": "Molecular formula", "value": "C16H22N6O4"}, {"label": "Molecular weight", "value": "362.38 g/mol"}, {"label": "PubChem CID", "value": "638678"}, {"label": "InChIKey", "value": "XNSAINXGIQZQOO-SRVKXCTJSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic tripeptide thyrotropin-releasing hormone used as a reference example for a small hypothalamic peptide record."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/638678')],
    related: [],
  },
  {
    id: "MOL-000027",
    collection: 'molecules',
    portal: 'data',
    name: "Buserelin",
    kicker: "GnRH agonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist. A public identity record for Buserelin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "57982-77-1"}, {"label": "Molecular formula", "value": "C60H86N16O13"}, {"label": "Molecular weight", "value": "1239.4 g/mol"}, {"label": "PubChem CID", "value": "50225"}, {"label": "InChIKey", "value": "CUWODFFVMXJOKD-UVLQAERKSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/50225')],
    related: [],
  },
  {
    id: "MOL-000028",
    collection: 'molecules',
    portal: 'data',
    name: "Nafarelin",
    kicker: "GnRH agonist",
    summary:
      "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist. A public identity record for Nafarelin; product grade, salt form, specification and regulatory status are not asserted here.",
    identifiers: [{"label": "CAS", "value": "76932-56-4"}, {"label": "Molecular formula", "value": "C66H83N17O13"}, {"label": "Molecular weight", "value": "1322.5 g/mol"}, {"label": "PubChem CID", "value": "25077405"}, {"label": "InChIKey", "value": "RWHUEXWOYVBUCI-ITQXDASVSA-N"}],
    fields: [{"label": "Peptide class", "value": "Synthetic decapeptide gonadotropin-releasing hormone receptor agonist."}, {"label": "Record scope", "value": "Identity fields verified against the PubChem record; sequence, salt and product specification are not asserted in this enrichment."}],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubchem, 'https://pubchem.ncbi.nlm.nih.gov/compound/25077405')],
    related: [],
  },

  // ── DATA: API products ───────────────────────────────────────────────────
  {
    id: 'API-000001',
    collection: 'products',
    portal: 'data',
    name: 'Oxytocin API — sample product record',
    kicker: 'Peptide API / sample',
    summary:
      'A catalogue record demonstrating the separation between molecule identity, product specification and batch evidence. This is not a quotation or a released batch.',
    identifiers: [
      { label: 'Product ID', value: 'API-000001' },
      { label: 'Molecule', value: 'MOL-000001' },
      { label: 'Sample catalogue code', value: 'SAMPLE-OXY-01' },
    ],
    fields: [
      { label: 'Product category', value: 'Peptide API (sample)' },
      { label: 'Catalogue purity display', value: '>99% — sample catalogue value, not a batch COA result' },
      { label: 'Salt form / grade', value: 'To be confirmed in a real quotation' },
      { label: 'Documentation status', value: 'No batch-specific document attached to this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000001', label: 'Oxytocin' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'MFR-000001', label: 'Sample API manufacturer — Europe' },
    ],
  },
  {
    id: 'API-000002',
    collection: 'products',
    portal: 'data',
    name: 'Teriparatide API — sample product record',
    kicker: 'Peptide API / sample',
    summary:
      'Demonstration API product linked to teriparatide; specifications and batch documents remain explicit gaps until verified.',
    identifiers: [
      { label: 'Product ID', value: 'API-000002' },
      { label: 'Molecule', value: 'MOL-000002' },
      { label: 'Sample catalogue code', value: 'SAMPLE-TER-01' },
    ],
    fields: [
      { label: 'Product category', value: 'Peptide API (sample)' },
      { label: 'Catalogue purity display', value: '>99% — sample catalogue value, not a batch COA result' },
      { label: 'Salt form / grade', value: 'To be confirmed in a real quotation' },
      { label: 'Documentation status', value: 'No batch-specific document attached to this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000002', label: 'Teriparatide' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'MFR-000001', label: 'Sample API manufacturer — Europe' },
    ],
  },
  {
    id: 'API-000003',
    collection: 'products',
    portal: 'data',
    name: 'Exendin-4 API — sample product record',
    kicker: 'Peptide API / sample',
    summary: 'Demonstration API product linked to Exendin-4 and the GLP-1 receptor research cluster.',
    identifiers: [
      { label: 'Product ID', value: 'API-000003' },
      { label: 'Molecule', value: 'MOL-000003' },
      { label: 'Sample catalogue code', value: 'SAMPLE-EXE-01' },
    ],
    fields: [
      { label: 'Product category', value: 'Peptide API (sample)' },
      { label: 'Catalogue purity display', value: '>99% — sample catalogue value, not a batch COA result' },
      { label: 'Salt form / grade', value: 'To be confirmed in a real quotation' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000003', label: 'Exendin-4' },
      { id: 'TGT-000001', label: 'GLP-1 receptor (GLP1R)' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },
  {
    id: 'API-000004',
    collection: 'products',
    portal: 'data',
    name: 'Liraglutide API — sample product record',
    kicker: 'Peptide API / sample',
    summary:
      'Demonstration product record showing how a lipidated peptide is connected to process, target and research records.',
    identifiers: [
      { label: 'Product ID', value: 'API-000004' },
      { label: 'Molecule', value: 'MOL-000004' },
      { label: 'Sample catalogue code', value: 'SAMPLE-LIR-01' },
    ],
    fields: [
      { label: 'Product category', value: 'Peptide API (sample)' },
      { label: 'Catalogue purity display', value: '>99% — sample catalogue value, not a batch COA result' },
      { label: 'Salt form / grade', value: 'To be confirmed in a real quotation' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000004', label: 'Liraglutide' },
      { id: 'MOD-000003', label: 'Lipidation modification' },
      { id: 'MFR-000001', label: 'Sample API manufacturer — Europe' },
    ],
  },
  {
    id: 'API-000005',
    collection: 'products',
    portal: 'data',
    name: 'Semaglutide API — sample product record',
    kicker: 'Peptide API / sample',
    summary:
      'The central demonstration product record. It links a molecule, synthesis process, manufacturer category, targets, trials and publications; no batch result is claimed.',
    identifiers: [
      { label: 'Product ID', value: 'API-000005' },
      { label: 'Molecule', value: 'MOL-000005' },
      { label: 'Sample catalogue code', value: 'SAMPLE-SEM-01' },
    ],
    fields: [
      { label: 'Product category', value: 'Peptide API (sample)' },
      { label: 'Catalogue purity display', value: '>99% — sample catalogue value, not a batch COA result' },
      { label: 'Salt form / grade', value: 'To be confirmed in a real quotation' },
      { label: 'Documentation status', value: 'No batch-specific document attached to this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000005', label: 'Semaglutide' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'MFR-000001', label: 'Sample API manufacturer — Europe' },
    ],
  },
  {
    id: 'API-000006',
    collection: 'products',
    portal: 'data',
    name: 'Eptifibatide API — sample product record',
    kicker: 'Peptide API / sample',
    summary: 'Demonstration product record for a disulfide-constrained cyclic peptide.',
    identifiers: [
      { label: 'Product ID', value: 'API-000006' },
      { label: 'Molecule', value: 'MOL-000006' },
      { label: 'Sample catalogue code', value: 'SAMPLE-EPT-01' },
    ],
    fields: [
      { label: 'Product category', value: 'Peptide API (sample)' },
      { label: 'Catalogue purity display', value: '>99% — sample catalogue value, not a batch COA result' },
      { label: 'Salt form / grade', value: 'To be confirmed in a real quotation' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000006', label: 'Eptifibatide' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },

  // ── DATA: modifications ─────────────────────────────────────────────────
  {
    id: 'MOD-000001',
    collection: 'modifications',
    portal: 'data',
    name: 'N-terminal acetylation',
    kicker: 'Chemical modification',
    summary:
      'Addition of an acetyl group to the N-terminus; often used to reduce exopeptidase susceptibility and alter charge. Applicability must be established for each sequence.',
    identifiers: [{ label: 'Modification ID', value: 'MOD-000001' }],
    fields: [
      { label: 'Chemical description', value: 'Acetylation of the N-terminal amino group' },
      { label: 'Structural implication', value: 'Removes the positive N-terminal charge and blocks aminopeptidase cleavage' },
      { label: 'Evidence status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000001', label: 'Solid-phase peptide synthesis' }],
  },
  {
    id: 'MOD-000002',
    collection: 'modifications',
    portal: 'data',
    name: 'C-terminal amidation',
    kicker: 'Chemical modification',
    summary:
      'Conversion of the C-terminal carboxylic acid to an amide; common in cyclic and receptor-binding peptides. The record describes the modification, not a claim about every peptide.',
    identifiers: [{ label: 'Modification ID', value: 'MOD-000002' }],
    fields: [
      { label: 'Chemical description', value: 'C-terminal carboxamide instead of carboxylic acid' },
      { label: 'Structural implication', value: 'Removes the terminal negative charge and can improve receptor binding or stability' },
      { label: 'Evidence status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000001', label: 'Oxytocin — sample association' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },
  {
    id: 'MOD-000003',
    collection: 'modifications',
    portal: 'data',
    name: 'Lipidation',
    kicker: 'Chemical modification',
    summary:
      'Attachment of a lipid chain to a peptide, often through a linker; used to modulate albumin binding and duration. The specific chain, linker and site require evidence for each molecule.',
    identifiers: [{ label: 'Modification ID', value: 'MOD-000003' }],
    fields: [
      { label: 'Chemical description', value: 'Covalent attachment of a lipid moiety to a peptide side chain or terminus' },
      { label: 'Structural implication', value: 'Introduces a hydrophobic anchor; can affect solubility, aggregation and albumin binding' },
      { label: 'Evidence status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MOL-000004', label: 'Liraglutide' },
      { id: 'MOL-000005', label: 'Semaglutide' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },

  // ── DATA: quality records ────────────────────────────────────────────────
  {
    id: 'QAL-000001',
    collection: 'quality',
    portal: 'data',
    name: 'Related substances specification — Semaglutide API sample',
    kicker: 'Quality record / specification',
    summary:
      'A sample specification record for related substances and purity, illustrating how a manufacturer criterion is kept separate from a reported batch result.',
    identifiers: [
      { label: 'Record ID', value: 'QAL-000001' },
      { label: 'Product', value: 'API-000005' },
      { label: 'Record kind', value: 'Manufacturer specification (sample)' },
    ],
    fields: [
      { label: 'Test', value: 'Related substances / purity' },
      { label: 'Method', value: 'Reversed-phase HPLC (method to be confirmed in a real specification)' },
      { label: 'Specification criterion', value: 'Sample criterion — not a batch result' },
      { label: 'Batch result', value: 'Not entered: a specification record cannot substitute for a lot COA' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide, SOURCES.ichQ7],
    related: [
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
      { id: 'MOL-000005', label: 'Semaglutide' },
      { id: 'DOC-000001', label: 'Sample COA — restricted document record' },
    ],
  },
  {
    id: 'QAL-000002',
    collection: 'quality',
    portal: 'data',
    name: 'Water content specification — Semaglutide API sample',
    kicker: 'Quality record / specification',
    summary:
      'A sample quality record for water determination by Karl Fischer titration; the acceptance criterion and method must be confirmed for a real product.',
    identifiers: [
      { label: 'Record ID', value: 'QAL-000002' },
      { label: 'Product', value: 'API-000005' },
      { label: 'Record kind', value: 'Manufacturer specification (sample)' },
    ],
    fields: [
      { label: 'Test', value: 'Water content' },
      { label: 'Method', value: 'Karl Fischer titration' },
      { label: 'Specification criterion', value: 'Sample criterion — not a batch result' },
      { label: 'Batch result', value: 'Not entered: no lot-specific COA is attached' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.ichQ7],
    related: [
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
      { id: 'MOL-000005', label: 'Semaglutide' },
    ],
  },
  {
    id: 'QAL-000003',
    collection: 'quality',
    portal: 'data',
    name: 'Residual solvents specification — Semaglutide API sample',
    kicker: 'Quality record / specification',
    summary:
      'A sample quality record showing the residual-solvent category as a specification item. The solvent list, limits and method are product- and process-specific.',
    identifiers: [
      { label: 'Record ID', value: 'QAL-000003' },
      { label: 'Product', value: 'API-000005' },
      { label: 'Record kind', value: 'Manufacturer specification (sample)' },
    ],
    fields: [
      { label: 'Test', value: 'Residual solvents' },
      { label: 'Method', value: 'Gas chromatography (method to be confirmed)' },
      { label: 'Specification criterion', value: 'Sample criterion — not a batch result' },
      { label: 'Batch result', value: 'Not entered: no lot-specific COA is attached' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.ichQ7],
    related: [
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
      { id: 'MOL-000005', label: 'Semaglutide' },
    ],
  },

  // ── DATA: document metadata ─────────────────────────────────────────────
  {
    id: 'DOC-000001',
    collection: 'documents',
    portal: 'data',
    name: 'Sample COA record — Semaglutide API (restricted)',
    kicker: 'Document metadata / restricted',
    summary:
      'A document-metadata record showing a restricted certificate of analysis. The file is not exposed publicly; the page demonstrates visibility and permission state.',
    identifiers: [
      { label: 'Document ID', value: 'DOC-000001' },
      { label: 'Document type', value: 'Certificate of analysis (COA)' },
    ],
    fields: [
      { label: 'Visibility', value: 'Restricted: approved business contact only' },
      { label: 'Document status', value: 'Sample metadata — no file attached' },
      { label: 'Related product', value: 'API-000005' },
      { label: 'Storage', value: 'Controlled document store (not public web root)' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
      { id: 'QAL-000001', label: 'Related substances specification — sample' },
    ],
  },
  {
    id: 'DOC-000002',
    collection: 'documents',
    portal: 'data',
    name: 'Sample SDS record — DMF',
    kicker: 'Document metadata / safety',
    summary:
      'A sample safety-data-sheet metadata record for DMF. It shows the document type and visibility without publishing a controlled file or inventing safety content.',
    identifiers: [
      { label: 'Document ID', value: 'DOC-000002' },
      { label: 'Document type', value: 'Safety data sheet (SDS)' },
    ],
    fields: [
      { label: 'Visibility', value: 'Public metadata only — obtain the controlled SDS from the supplier' },
      { label: 'Document status', value: 'Sample metadata — no file attached' },
      { label: 'Related material', value: 'MAT-000004' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'MAT-000004', label: 'DMF (N,N-dimethylformamide)' }],
  },

  // ── DATA: regulatory ─────────────────────────────────────────────────────
  {
    id: 'REG-000001',
    collection: 'regulatory',
    portal: 'data',
    name: 'EMA guideline on synthetic peptide development and manufacture',
    kicker: 'Regulatory guidance / EU',
    summary:
      'A guidance reference for the development and manufacture of synthetic peptides. This is not an approval, marketing authorisation or certificate for any product.',
    identifiers: [
      { label: 'Record ID', value: 'REG-000001' },
      { label: 'Authority', value: 'European Medicines Agency (EMA)' },
      { label: 'Jurisdiction', value: 'European Union' },
    ],
    fields: [
      { label: 'Regulatory category', value: 'Scientific guideline' },
      { label: 'Status', value: 'Published guidance reference — not a product approval' },
      { label: 'Scope', value: 'Development and manufacture of synthetic peptides' },
      { label: 'Official reference', value: 'EMA guideline PDF (see source)' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide],
    related: [
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'PROC-000002', label: 'Liquid-phase peptide synthesis' },
    ],
  },
  {
    id: 'REG-000002',
    collection: 'regulatory',
    portal: 'data',
    name: 'ICH Q7 — GMP guide for active pharmaceutical ingredients',
    kicker: 'Regulatory guidance / international',
    summary:
      'The ICH Q7 guidance for GMP of active pharmaceutical ingredients. It is a GMP reference, not evidence that a specific company, site or product is certified.',
    identifiers: [
      { label: 'Record ID', value: 'REG-000002' },
      { label: 'Authority', value: 'International Council for Harmonisation (ICH)' },
      { label: 'Jurisdiction', value: 'ICH regions' },
    ],
    fields: [
      { label: 'Regulatory category', value: 'GMP guideline' },
      { label: 'Status', value: 'Published guidance reference — not a site certification' },
      { label: 'Scope', value: 'Active pharmaceutical ingredients' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-15',
    sources: [SOURCES.ichQ7],
    related: [
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC' },
    ],
  },

  // ── RESEARCH: targets ───────────────────────────────────────────────────
  {
    id: 'TGT-000001',
    collection: 'targets',
    portal: 'research',
    name: 'GLP-1 receptor (GLP1R)',
    kicker: 'Biological target',
    summary:
      'The glucagon-like peptide-1 receptor is a class B GPCR and a research target for several peptide agonists in this sample dataset.',
    identifiers: [
      { label: 'Target ID', value: 'TGT-000001' },
      { label: 'Gene', value: 'GLP1R' },
      { label: 'UniProt', value: 'P43220' },
    ],
    fields: [
      { label: 'Biological function', value: 'Receptor for glucagon-like peptide-1; involved in glucose-dependent insulin secretion and appetite regulation' },
      { label: 'Evidence status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.uniprot, 'https://www.uniprot.org/uniprotkb/P43220')],
    related: [
      { id: 'MOL-000003', label: 'Exendin-4' },
      { id: 'MOL-000004', label: 'Liraglutide' },
      { id: 'MOL-000005', label: 'Semaglutide' },
    ],
  },
  {
    id: 'TGT-000002',
    collection: 'targets',
    portal: 'research',
    name: 'Oxytocin receptor (OXTR)',
    kicker: 'Biological target',
    summary: 'The oxytocin receptor is a G-protein-coupled receptor and the canonical target for oxytocin.',
    identifiers: [
      { label: 'Target ID', value: 'TGT-000002' },
      { label: 'Gene', value: 'OXTR' },
      { label: 'UniProt', value: 'P30559' },
    ],
    fields: [
      { label: 'Biological function', value: 'Receptor for oxytocin; mediates uterine contraction and milk ejection and has broader central roles' },
      { label: 'Evidence status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.uniprot, 'https://www.uniprot.org/uniprotkb/P30559')],
    related: [{ id: 'MOL-000001', label: 'Oxytocin' }],
  },
  {
    id: 'TGT-000003',
    collection: 'targets',
    portal: 'research',
    name: 'PTH1 receptor (PTH1R)',
    kicker: 'Biological target',
    summary:
      'The parathyroid hormone 1 receptor mediates PTH and PTHrP signalling and is the target context for teriparatide.',
    identifiers: [
      { label: 'Target ID', value: 'TGT-000003' },
      { label: 'Gene', value: 'PTH1R' },
      { label: 'UniProt', value: 'Q03431' },
    ],
    fields: [
      { label: 'Biological function', value: 'GPCR for parathyroid hormone and parathyroid hormone-related protein; regulates calcium and phosphate' },
      { label: 'Evidence status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [at(SOURCES.uniprot, 'https://www.uniprot.org/uniprotkb/Q03431')],
    related: [{ id: 'MOL-000002', label: 'Teriparatide' }],
  },

  // ── RESEARCH: publications ──────────────────────────────────────────────
  {
    id: 'PUB-000001',
    collection: 'publications',
    portal: 'research',
    name: 'Semaglutide and cardiovascular outcomes: systematic review',
    kicker: 'Publication / 2026',
    summary:
      'PubMed-indexed systematic review with meta-analysis and meta-regression on semaglutide and cardiovascular outcomes; metadata is shown as a research record, not a treatment claim.',
    identifiers: [
      { label: 'Publication ID', value: 'PUB-000001' },
      { label: 'PMID', value: '43197738' },
      { label: 'DOI', value: '10.1080/14017431.2026.2780974' },
    ],
    fields: [
      { label: 'Journal', value: 'Scandinavian Cardiovascular Journal' },
      { label: 'Publication date', value: '2026-12-16' },
      { label: 'Publication type', value: 'Systematic review / meta-analysis' },
      { label: 'Authors', value: 'See PubMed record' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubmed, 'https://pubmed.ncbi.nlm.nih.gov/43197738/')],
    related: [{ id: 'MOL-000005', label: 'Semaglutide' }],
  },
  {
    id: 'PUB-000002',
    collection: 'publications',
    portal: 'research',
    name: 'Endocrine comorbidities and response to semaglutide and tirzepatide',
    kicker: 'Publication / 2026',
    summary:
      'PubMed-indexed systematic review on endocrine comorbidities and clinical response to semaglutide and tirzepatide. Metadata only; the platform does not endorse a clinical conclusion.',
    identifiers: [
      { label: 'Publication ID', value: 'PUB-000002' },
      { label: 'PMID', value: '43170830' },
      { label: 'DOI', value: '10.1007/s00592-026-02813-2' },
    ],
    fields: [
      { label: 'Journal', value: 'Acta Diabetologica' },
      { label: 'Publication date', value: '2026-12-11' },
      { label: 'Publication type', value: 'Systematic review' },
      { label: 'Authors', value: 'See PubMed record' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-15',
    sources: [at(SOURCES.pubmed, 'https://pubmed.ncbi.nlm.nih.gov/43170830/')],
    related: [
      { id: 'MOL-000005', label: 'Semaglutide' },
      { id: 'MOL-000004', label: 'Liraglutide' },
    ],
  },

  // ── RESEARCH: trials ────────────────────────────────────────────────────
  {
    id: 'TRIAL-000001',
    collection: 'trials',
    portal: 'research',
    name: 'STEP 1 — semaglutide in overweight or obesity',
    kicker: 'Phase 3 / completed',
    summary:
      'ClinicalTrials.gov record NCT03548935. Registry status is not proof of efficacy or regulatory approval; the record describes the trial, not a product claim.',
    identifiers: [
      { label: 'Trial ID', value: 'TRIAL-000001' },
      { label: 'Registry ID', value: 'NCT03548935' },
    ],
    fields: [
      { label: 'Sponsor', value: 'Novo Nordisk A/S' },
      { label: 'Phase', value: 'Phase 3' },
      { label: 'Status', value: 'Completed (registry record)' },
      { label: 'Indication / population', value: 'Overweight or obesity' },
      { label: 'Source', value: 'ClinicalTrials.gov' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-15',
    sources: [at(SOURCES.clinicaltrials, 'https://clinicaltrials.gov/study/NCT03548935')],
    related: [{ id: 'MOL-000005', label: 'Semaglutide' }],
  },
  {
    id: 'TRIAL-000002',
    collection: 'trials',
    portal: 'research',
    name: 'Tirzepatide versus semaglutide in type 2 diabetes',
    kicker: 'Phase 3 / completed',
    summary:
      'ClinicalTrials.gov record NCT03987919 comparing tirzepatide with semaglutide as add-on therapy to metformin. The platform records the trial only; it does not rank products.',
    identifiers: [
      { label: 'Trial ID', value: 'TRIAL-000002' },
      { label: 'Registry ID', value: 'NCT03987919' },
    ],
    fields: [
      { label: 'Sponsor', value: 'Eli Lilly and Company' },
      { label: 'Phase', value: 'Phase 3' },
      { label: 'Status', value: 'Completed (registry record)' },
      { label: 'Indication / population', value: 'Type 2 diabetes' },
      { label: 'Source', value: 'ClinicalTrials.gov' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-15',
    sources: [at(SOURCES.clinicaltrials, 'https://clinicaltrials.gov/study/NCT03987919')],
    related: [
      { id: 'MOL-000005', label: 'Semaglutide' },
      { id: 'MOL-000004', label: 'Liraglutide' },
    ],
  },

  // ── RESEARCH: patents ───────────────────────────────────────────────────
  {
    id: 'PAT-000001',
    collection: 'patents',
    portal: 'research',
    name: 'Sample patent record — GLP-1 receptor agonist peptide analogues',
    kicker: 'Sample record',
    summary:
      'A workflow demonstration record only. It is not a real patent, does not assert a legal status and must be replaced with a verified patent record before publication.',
    identifiers: [
      { label: 'Patent record', value: 'PAT-000001' },
      { label: 'Patent number', value: 'Not published in this sample' },
    ],
    fields: [
      { label: 'Jurisdiction', value: 'Not specified in this sample' },
      { label: 'Applicant', value: 'Sample record' },
      { label: 'Legal status', value: 'Not assessed' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'MOL-000005', label: 'Semaglutide — sample association' }],
  },

  // ── TECH: processes ─────────────────────────────────────────────────────
  {
    id: 'PROC-000001',
    collection: 'processes',
    portal: 'tech',
    name: 'Solid-phase peptide synthesis (SPPS)',
    kicker: 'Manufacturing process / conceptual',
    summary:
      'A conceptual overview of Fmoc-based solid-phase peptide synthesis: resin loading, deprotection, coupling, washing, cleavage and isolation. It is not a validated manufacturing instruction.',
    identifiers: [{ label: 'Process ID', value: 'PROC-000001' }],
    fields: [
      { label: 'Scientific principle', value: 'Stepwise chain elongation on an insoluble solid support with protected amino acids' },
      { label: 'Typical stages', value: 'Resin selection/loading → Fmoc deprotection → amino-acid coupling → washing → repeat elongation → cleavage/deprotection → crude peptide' },
      { label: 'Applicable peptide types', value: 'Many synthetic linear and cyclic peptides; suitability depends on sequence, length and modification' },
      { label: 'Critical process parameters (examples)', value: 'Coupling efficiency, deprotection time, resin swelling, temperature, reagent purity and mixing' },
      { label: 'Critical quality attributes', value: 'Identity, purity, related substances, sequence integrity and residual solvents (method-dependent)' },
      { label: 'Limitations', value: 'Sequence-dependent aggregation, difficult couplings, resin scale and cost; process conditions are not specified here' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide, SOURCES.ichQ7],
    related: [
      { id: 'MAT-000001', label: 'Fmoc-protected amino acids' },
      { id: 'MAT-000002', label: 'Wang resin' },
      { id: 'MAT-000003', label: 'HATU' },
      { id: 'MAT-000004', label: 'DMF' },
      { id: 'MAT-000005', label: 'TFA' },
      { id: 'EQP-000001', label: 'Solid-phase peptide synthesizer' },
      { id: 'MOL-000005', label: 'Semaglutide' },
    ],
  },
  {
    id: 'PROC-000002',
    collection: 'processes',
    portal: 'tech',
    name: 'Liquid-phase peptide synthesis (LPPS)',
    kicker: 'Manufacturing process / conceptual',
    summary:
      'A conceptual overview of liquid-phase peptide synthesis, where the growing peptide and reagents are handled in solution. It is not a validated procedure.',
    identifiers: [{ label: 'Process ID', value: 'PROC-000002' }],
    fields: [
      { label: 'Scientific principle', value: 'Stepwise or fragment coupling in solution with soluble intermediates and purification between stages' },
      { label: 'Typical stages', value: 'Fragment preparation → coupling → work-up → purification → isolation → next coupling' },
      { label: 'Applicable peptide types', value: 'Selected fragments, short peptides and hybrid routes; suitability is sequence- and scale-dependent' },
      { label: 'Critical process parameters (examples)', value: 'Solvent choice, reagent stoichiometry, temperature, coupling time and purification efficiency' },
      { label: 'Limitations', value: 'Solubility and purification burden; route selection requires process development' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide],
    related: [
      { id: 'MAT-000004', label: 'DMF' },
      { id: 'EQP-000001', label: 'Solid-phase peptide synthesizer — route comparison' },
    ],
  },
  {
    id: 'PROC-000003',
    collection: 'processes',
    portal: 'tech',
    name: 'Preparative reverse-phase HPLC purification',
    kicker: 'Purification process / conceptual',
    summary:
      'A conceptual workflow for purifying a crude peptide by preparative reverse-phase HPLC, from sample preparation to fraction pooling and characterisation.',
    identifiers: [{ label: 'Process ID', value: 'PROC-000003' }],
    fields: [
      { label: 'Scientific principle', value: 'Differential partitioning between a hydrophobic stationary phase and a polar mobile phase' },
      { label: 'Typical stages', value: 'Crude dissolution → sample preparation → gradient separation → fraction collection → analytical evaluation → pooling → concentration' },
      { label: 'Critical process parameters (examples)', value: 'Column chemistry, mobile-phase composition, gradient, load, temperature and fraction criteria' },
      { label: 'Limitations', value: 'Close impurities may be difficult to resolve; scale, solvent consumption and loading require development' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide, SOURCES.ichQ7],
    related: [
      { id: 'MAT-000006', label: 'C18 silica' },
      { id: 'EQP-000002', label: 'Preparative HPLC system' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis' },
    ],
  },
  {
    id: 'PROC-000004',
    collection: 'processes',
    portal: 'tech',
    name: 'Lyophilisation',
    kicker: 'Isolation process / conceptual',
    summary:
      'A conceptual overview of freeze-drying a peptide solution: freezing, primary drying and secondary drying. Formulation and cycle parameters require product-specific development.',
    identifiers: [{ label: 'Process ID', value: 'PROC-000004' }],
    fields: [
      { label: 'Scientific principle', value: 'Removal of solvent by sublimation under reduced pressure after freezing' },
      { label: 'Typical stages', value: 'Formulation → freezing → primary drying → secondary drying → stoppering and storage' },
      { label: 'Critical process parameters (examples)', value: 'Formulation composition, fill depth, shelf temperature, chamber pressure and cycle time' },
      { label: 'Limitations', value: 'Cycle development, cake appearance, residual moisture and stability are product-specific' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MAT-000007', label: 'Mannitol' },
      { id: 'MAT-000008', label: 'Trehalose' },
      { id: 'EQP-000003', label: 'Lyophilizer' },
    ],
  },

  // ── TECH: materials ─────────────────────────────────────────────────────
  {
    id: 'MAT-000001',
    collection: 'materials',
    portal: 'tech',
    name: 'Fmoc-protected amino acids',
    kicker: 'Amino acid derivatives',
    summary:
      'A class of protected amino-acid building blocks for Fmoc SPPS. Identity varies by individual amino acid; this record is a class-level entry, not a single CAS substance.',
    identifiers: [
      { label: 'Material ID', value: 'MAT-000001' },
      { label: 'Material category', value: 'Amino acid derivative' },
    ],
    fields: [
      { label: 'Main application', value: 'Chain elongation in Fmoc-based solid-phase peptide synthesis' },
      { label: 'Identity scope', value: 'Class record; individual CAS and formula depend on the amino acid and protecting group' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
      { label: 'Storage', value: 'Follow supplier certificate and local SOP; not specified here' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' }],
  },
  {
    id: 'MAT-000002',
    collection: 'materials',
    portal: 'tech',
    name: 'Wang resin',
    kicker: 'Solid-phase support',
    summary: 'A hydroxymethyl-based polystyrene resin used as a solid support for C-terminal acid peptides. Loading and lot qualification are supplier- and process-specific.',
    identifiers: [{ label: 'Material ID', value: 'MAT-000002' }],
    fields: [
      { label: 'Material category', value: 'Peptide synthesis resin' },
      { label: 'Function', value: 'Solid support for stepwise chain elongation' },
      { label: 'Identity scope', value: 'Polymer support; degree of cross-linking and loading vary by product' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' }],
  },
  {
    id: 'MAT-000003',
    collection: 'materials',
    portal: 'tech',
    name: 'HATU',
    kicker: 'Coupling reagent',
    summary: 'A uronium-type coupling reagent used to activate the C-terminal carboxyl group during peptide coupling. Handling and compatibility are process-dependent.',
    identifiers: [{ label: 'Material ID', value: 'MAT-000003' }],
    fields: [
      { label: 'Material category', value: 'Coupling reagent' },
      { label: 'Function', value: 'Carboxyl activation during amide bond formation' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' }],
  },
  {
    id: 'MAT-000004',
    collection: 'materials',
    portal: 'tech',
    name: 'DMF (N,N-dimethylformamide)',
    kicker: 'Process solvent',
    summary: 'A polar aprotic solvent used in peptide synthesis and purification. Residual solvent control is a quality consideration for the final API.',
    identifiers: [
      { label: 'Material ID', value: 'MAT-000004' },
      { label: 'CAS', value: '68-12-2' },
    ],
    fields: [
      { label: 'Material category', value: 'Solvent' },
      { label: 'Function', value: 'Solvation of protected amino acids and resin swelling' },
      { label: 'Handling', value: 'Follow safety data sheet; use in a controlled ventilation area' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' },
      { id: 'PROC-000002', label: 'Liquid-phase peptide synthesis (LPPS)' },
    ],
  },
  {
    id: 'MAT-000005',
    collection: 'materials',
    portal: 'tech',
    name: 'TFA (trifluoroacetic acid)',
    kicker: 'Cleavage reagent',
    summary: 'A strong acid used in cleavage/deprotection cocktails and in analytical mobile phases. Compatibility with the peptide and equipment must be established.',
    identifiers: [
      { label: 'Material ID', value: 'MAT-000005' },
      { label: 'CAS', value: '76-05-1' },
    ],
    fields: [
      { label: 'Material category', value: 'Cleavage reagent' },
      { label: 'Function', value: 'Cleavage from resin and removal of acid-labile protecting groups' },
      { label: 'Handling', value: 'Corrosive; follow safety data sheet' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' }],
  },
  {
    id: 'MAT-000006',
    collection: 'materials',
    portal: 'tech',
    name: 'C18 silica',
    kicker: 'Chromatography stationary phase',
    summary: 'An octadecyl-bonded silica used in reverse-phase HPLC. Particle size, pore size, bonding and end-capping vary by product and affect separation.',
    identifiers: [{ label: 'Material ID', value: 'MAT-000006' }],
    fields: [
      { label: 'Material category', value: 'Purification material' },
      { label: 'Function', value: 'Hydrophobic stationary phase for peptide separation' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC purification' },
      { id: 'EQP-000002', label: 'Preparative HPLC system' },
    ],
  },
  {
    id: 'MAT-000007',
    collection: 'materials',
    portal: 'tech',
    name: 'Mannitol',
    kicker: 'Formulation excipient',
    summary: 'A sugar alcohol used as a bulking agent or lyoprotectant in freeze-dried formulations. Formulation function and grade must be specified per product.',
    identifiers: [{ label: 'Material ID', value: 'MAT-000007' }],
    fields: [
      { label: 'Material category', value: 'Formulation excipient' },
      { label: 'Function', value: 'Bulking agent / lyoprotectant in lyophilised formulations' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000004', label: 'Lyophilisation' }],
  },
  {
    id: 'MAT-000008',
    collection: 'materials',
    portal: 'tech',
    name: 'Trehalose',
    kicker: 'Lyoprotectant',
    summary: 'A non-reducing disaccharide used as a lyoprotectant and stabiliser in some peptide formulations. Grade and qualification are product-specific.',
    identifiers: [{ label: 'Material ID', value: 'MAT-000008' }],
    fields: [
      { label: 'Material category', value: 'Formulation excipient' },
      { label: 'Function', value: 'Lyoprotectant / stabiliser' },
      { label: 'Qualification status', value: 'Not qualified for a specific process in this sample' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000004', label: 'Lyophilisation' }],
  },

  // ── TECH: equipment ─────────────────────────────────────────────────────
  {
    id: 'EQP-000001',
    collection: 'equipment',
    portal: 'tech',
    name: 'Solid-phase peptide synthesizer',
    kicker: 'Synthesis equipment',
    summary: 'A generic category for automated or semi-automated SPPS instruments. Vendor, model, scale and automation level are not specified in this sample.',
    identifiers: [{ label: 'Equipment ID', value: 'EQP-000001' }],
    fields: [
      { label: 'Equipment type', value: 'Peptide synthesizer' },
      { label: 'Operating principle', value: 'Automated reagent delivery, mixing and washing for stepwise synthesis' },
      { label: 'Capacity', value: 'Vendor- and configuration-dependent; not specified in this sample' },
      { label: 'Qualification information', value: 'Not assessed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' },
      { id: 'PROC-000002', label: 'Liquid-phase peptide synthesis (LPPS)' },
    ],
  },
  {
    id: 'EQP-000002',
    collection: 'equipment',
    portal: 'tech',
    name: 'Preparative HPLC system',
    kicker: 'Purification equipment',
    summary: 'A generic preparative chromatography system for peptide purification. Column dimensions, pumping capacity and detector configuration are not specified.',
    identifiers: [{ label: 'Equipment ID', value: 'EQP-000002' }],
    fields: [
      { label: 'Equipment type', value: 'Preparative HPLC / chromatography system' },
      { label: 'Operating principle', value: 'Pump-driven mobile phase through a stationary phase with fraction collection' },
      { label: 'Capacity', value: 'Vendor- and configuration-dependent' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC purification' },
      { id: 'MAT-000006', label: 'C18 silica' },
    ],
  },
  {
    id: 'EQP-000003',
    collection: 'equipment',
    portal: 'tech',
    name: 'Lyophilizer',
    kicker: 'Drying equipment',
    summary: 'A generic freeze-dryer with a cooled shelf and vacuum chamber. Shelf temperature, condenser capacity and cycle control depend on the equipment.',
    identifiers: [{ label: 'Equipment ID', value: 'EQP-000003' }],
    fields: [
      { label: 'Equipment type', value: 'Freeze-dryer / lyophiliser' },
      { label: 'Operating principle', value: 'Frozen solvent is removed by sublimation under reduced pressure' },
      { label: 'Capacity', value: 'Vendor- and configuration-dependent' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'PROC-000004', label: 'Lyophilisation' }],
  },
  {
    id: 'EQP-000004',
    collection: 'equipment',
    portal: 'tech',
    name: 'LC-MS system',
    kicker: 'Analytical equipment',
    summary: 'A generic liquid-chromatography–mass-spectrometry system used for identity and impurity characterisation. Model, ionisation source and performance are not specified.',
    identifiers: [{ label: 'Equipment ID', value: 'EQP-000004' }],
    fields: [
      { label: 'Equipment type', value: 'LC-MS system' },
      { label: 'Operating principle', value: 'Chromatographic separation followed by mass spectrometric detection' },
      { label: 'Capacity', value: 'Vendor- and configuration-dependent' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC purification' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' },
    ],
  },

  // ── MARKET: manufacturers ───────────────────────────────────────────────
  {
    id: 'MFR-000001',
    collection: 'manufacturers',
    portal: 'market',
    name: 'Sample API manufacturer — Europe',
    kicker: 'API manufacturer / sample record',
    summary:
      'A sample company profile for layout and relationship testing. It is not a verified company, capability claim or supplier recommendation.',
    identifiers: [{ label: 'Company ID', value: 'MFR-000001' }],
    fields: [
      { label: 'Business category', value: 'Peptide API manufacturer / CDMO — sample' },
      { label: 'Country', value: 'Europe — sample entry' },
      { label: 'Manufacturing capabilities', value: 'Sample description: SPPS, purification and analytical control' },
      { label: 'Verification status', value: 'Sample record; no company verification performed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'API-000001', label: 'Oxytocin API — sample product record' },
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' },
    ],
  },
  {
    id: 'MFR-000002',
    collection: 'manufacturers',
    portal: 'market',
    name: 'Sample CDMO — Asia',
    kicker: 'CDMO / sample record',
    summary:
      'A sample CDMO profile used to demonstrate region and capability fields. It is not a real company record and must not be used for supplier selection.',
    identifiers: [{ label: 'Company ID', value: 'MFR-000002' }],
    fields: [
      { label: 'Business category', value: 'CDMO — sample' },
      { label: 'Country', value: 'Asia — sample entry' },
      { label: 'Manufacturing capabilities', value: 'Sample description: process development and analytical support' },
      { label: 'Verification status', value: 'Sample record; no company verification performed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'PROC-000001', label: 'Solid-phase peptide synthesis (SPPS)' },
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC purification' },
      { id: 'EQP-000002', label: 'Preparative HPLC system' },
    ],
  },
  {
    id: 'MFR-000003',
    collection: 'manufacturers',
    portal: 'market',
    name: 'Sample equipment supplier — Global',
    kicker: 'Equipment supplier / sample record',
    summary:
      'A sample supplier profile for the equipment category. It is not a real supplier, brand or recommendation.',
    identifiers: [{ label: 'Company ID', value: 'MFR-000003' }],
    fields: [
      { label: 'Business category', value: 'Equipment supplier — sample' },
      { label: 'Country', value: 'Global — sample entry' },
      { label: 'Manufacturing capabilities', value: 'Sample description: synthesis, chromatography and drying equipment' },
      { label: 'Verification status', value: 'Sample record; no company verification performed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'EQP-000001', label: 'Solid-phase peptide synthesizer' },
      { id: 'EQP-000002', label: 'Preparative HPLC system' },
      { id: 'EQP-000003', label: 'Lyophilizer' },
    ],
  },

  // ── MARKET: procurement signals ─────────────────────────────────────────
  {
    id: 'SIG-000001',
    collection: 'signals',
    portal: 'market',
    name: 'Sample procurement signal — peptide API',
    kicker: 'Inferred opportunity / illustrative',
    summary:
      'An illustrative signal record for workflow testing. It is an inferred opportunity, not a purchase order, and must not be presented as confirmed demand.',
    identifiers: [{ label: 'Signal ID', value: 'SIG-000001' }],
    fields: [
      { label: 'Signal kind', value: 'Inferred opportunity — illustrative sample' },
      { label: 'Scope', value: 'Peptide API; no quantity, buyer or destination is asserted' },
      { label: 'Source date', value: '2026-12-15' },
      { label: 'Record status', value: sampleNote },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [{ id: 'MOL-000005', label: 'Semaglutide — sample context' }],
  },

  // ── TECH: analytical methods ─────────────────────────────────────────────
  {
    id: 'MET-000001',
    collection: 'methods',
    portal: 'tech',
    name: 'Reversed-phase HPLC (RP-HPLC)',
    kicker: 'Analytical method / chromatography',
    summary:
      'A separation method using a hydrophobic stationary phase and a polar mobile phase. In peptide work it is commonly used for purity, related substances and fraction evaluation.',
    identifiers: [{ label: 'Method ID', value: 'MET-000001' }],
    fields: [
      { label: 'Analytical principle', value: 'Differential partitioning between a hydrophobic stationary phase and a polar mobile phase' },
      { label: 'Typical application', value: 'Purity, related substances and preparative fraction assessment' },
      { label: 'Limitations', value: 'Method-dependent; close impurities and sequence-specific behaviour require development' },
      { label: 'Related quality attributes', value: 'Purity, related substances, retention time and peak profile' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide, SOURCES.ichQ7],
    related: [
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC purification' },
      { id: 'MAT-000006', label: 'C18 silica' },
      { id: 'QAL-000001', label: 'Related substances specification — sample' },
    ],
  },
  {
    id: 'MET-000002',
    collection: 'methods',
    portal: 'tech',
    name: 'LC-MS (liquid chromatography–mass spectrometry)',
    kicker: 'Analytical method / identity',
    summary:
      'A hyphenated technique that separates components by liquid chromatography and detects them by mass spectrometry. It supports identity and impurity characterisation when appropriately validated.',
    identifiers: [{ label: 'Method ID', value: 'MET-000002' }],
    fields: [
      { label: 'Analytical principle', value: 'Chromatographic separation followed by mass-to-charge detection' },
      { label: 'Typical application', value: 'Identity confirmation and impurity/related-substance characterisation' },
      { label: 'Limitations', value: 'Ionisation, adducts and response factors require method-specific interpretation' },
      { label: 'Equipment requirement', value: 'LC-MS system with suitable chromatographic and ionisation configuration' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide],
    related: [
      { id: 'EQP-000004', label: 'LC-MS system' },
      { id: 'PROC-000003', label: 'Preparative reverse-phase HPLC purification' },
    ],
  },
  {
    id: 'MET-000003',
    collection: 'methods',
    portal: 'tech',
    name: 'UPLC (ultra-performance liquid chromatography)',
    kicker: 'Analytical method / chromatography',
    summary:
      'A liquid-chromatography variant using small-particle columns and higher pressure to improve speed or resolution. It is a platform, not a guarantee of better separation for every peptide.',
    identifiers: [{ label: 'Method ID', value: 'MET-000003' }],
    fields: [
      { label: 'Analytical principle', value: 'High-pressure separation on small-particle stationary phases' },
      { label: 'Typical application', value: 'Faster screening, purity and related-substance analysis where the method is validated' },
      { label: 'Limitations', value: 'Method transfer, column lifetime and detector suitability must be assessed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.ichQ7],
    related: [{ id: 'QAL-000001', label: 'Related substances specification — sample' }],
  },
  {
    id: 'MET-000004',
    collection: 'methods',
    portal: 'tech',
    name: 'Amino acid analysis',
    kicker: 'Analytical method / composition',
    summary:
      'Hydrolysis followed by separation and quantitation of amino acids. It can support composition checks but does not by itself establish sequence order or full identity.',
    identifiers: [{ label: 'Method ID', value: 'MET-000004' }],
    fields: [
      { label: 'Analytical principle', value: 'Hydrolysis of the peptide followed by amino-acid separation and detection' },
      { label: 'Typical application', value: 'Compositional check and support for identity/characterisation' },
      { label: 'Limitations', value: 'Destruction of some residues, hydrolysis conditions and uncommon amino acids require evaluation' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.emaPeptide],
    related: [{ id: 'MOL-000001', label: 'Oxytocin' }],
  },
  {
    id: 'MET-000005',
    collection: 'methods',
    portal: 'tech',
    name: 'Residual solvent analysis (GC)',
    kicker: 'Analytical method / residual solvents',
    summary:
      'Gas chromatography, often with headspace sampling, used to screen and quantify residual solvents. The solvent list and limits depend on the process and the applicable quality requirement.',
    identifiers: [{ label: 'Method ID', value: 'MET-000005' }],
    fields: [
      { label: 'Analytical principle', value: 'Partitioning of volatile compounds between a gas phase and a stationary phase' },
      { label: 'Typical application', value: 'Residual solvent screening and quantitation in a peptide API' },
      { label: 'Limitations', value: 'Volatility, matrix effects and limits require method validation' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.ichQ7],
    related: [{ id: 'QAL-000003', label: 'Residual solvents specification — sample' }],
  },

  // ── MARKET: suppliers ───────────────────────────────────────────────────
  {
    id: 'SUP-000001',
    collection: 'suppliers',
    portal: 'market',
    name: 'Sample distributor — Europe',
    kicker: 'Distributor / sample record',
    summary:
      'A sample distributor profile. A distributor is a commercial role, not a manufacturing site; this record is not a supplier recommendation.',
    identifiers: [{ label: 'Supplier ID', value: 'SUP-000001' }],
    fields: [
      { label: 'Supplier role', value: 'Distributor — sample' },
      { label: 'Country', value: 'Europe — sample entry' },
      { label: 'Verification status', value: 'Sample record; no company verification performed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MFR-000001', label: 'Sample API manufacturer — Europe' },
      { id: 'API-000005', label: 'Semaglutide API — sample product record' },
    ],
  },
  {
    id: 'SUP-000002',
    collection: 'suppliers',
    portal: 'market',
    name: 'Sample reagent supplier — Asia',
    kicker: 'Reagent supplier / sample record',
    summary:
      'A sample reagent supplier profile. Reagent supply is separate from API manufacturing and does not imply GMP qualification of a material.',
    identifiers: [{ label: 'Supplier ID', value: 'SUP-000002' }],
    fields: [
      { label: 'Supplier role', value: 'Reagent supplier — sample' },
      { label: 'Country', value: 'Asia — sample entry' },
      { label: 'Verification status', value: 'Sample record; no company verification performed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MAT-000001', label: 'Fmoc-protected amino acids' },
      { id: 'MAT-000003', label: 'HATU' },
    ],
  },
  {
    id: 'SUP-000003',
    collection: 'suppliers',
    portal: 'market',
    name: 'Sample analytical service provider — Global',
    kicker: 'Analytical service / sample record',
    summary:
      'A sample analytical service provider profile. Analytical services support method development or testing but are not the API manufacturer of record.',
    identifiers: [{ label: 'Supplier ID', value: 'SUP-000003' }],
    fields: [
      { label: 'Supplier role', value: 'Analytical service provider — sample' },
      { label: 'Country', value: 'Global — sample entry' },
      { label: 'Verification status', value: 'Sample record; no company verification performed' },
    ],
    verification: 'sample',
    updated: '2026-12-15',
    sources: [SOURCES.internal],
    related: [
      { id: 'MET-000001', label: 'Reversed-phase HPLC (RP-HPLC)' },
      { id: 'MET-000002', label: 'LC-MS (liquid chromatography–mass spectrometry)' },
    ],
  },
  {
    id: 'TRIAL-000003',
    collection: 'trials',
    portal: 'research',
    name: 'SELECT — semaglutide and cardiovascular outcomes in overweight/obesity',
    kicker: 'Phase 3 / completed',
    summary:
      'ClinicalTrials.gov record NCT03574597. The registry record describes a cardiovascular outcomes trial in overweight or obesity; it is not a product claim or an efficacy conclusion.',
    identifiers: [
      { label: 'Trial ID', value: 'TRIAL-000003' },
      { label: 'Registry ID', value: 'NCT03574597' },
    ],
    fields: [
      { label: 'Sponsor', value: 'Novo Nordisk A/S' },
      { label: 'Phase', value: 'Phase 3' },
      { label: 'Status', value: 'Completed (registry record)' },
      { label: 'Indication / population', value: 'Overweight or obesity' },
      { label: 'Source', value: 'ClinicalTrials.gov' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.clinicaltrials, 'https://clinicaltrials.gov/study/NCT03574597')],
    related: [{ id: 'MOL-000005', label: 'Semaglutide' }],
  },
  {
    id: 'TRIAL-000004',
    collection: 'trials',
    portal: 'research',
    name: 'SUSTAIN-6 — semaglutide cardiovascular outcomes in type 2 diabetes',
    kicker: 'Phase 3 / completed',
    summary:
      'ClinicalTrials.gov record NCT01720446. A long-term cardiovascular outcomes trial in type 2 diabetes; the platform records the registry entry, not a comparative treatment ranking.',
    identifiers: [
      { label: 'Trial ID', value: 'TRIAL-000004' },
      { label: 'Registry ID', value: 'NCT01720446' },
    ],
    fields: [
      { label: 'Sponsor', value: 'Novo Nordisk A/S' },
      { label: 'Phase', value: 'Phase 3' },
      { label: 'Status', value: 'Completed (registry record)' },
      { label: 'Indication / population', value: 'Type 2 diabetes' },
      { label: 'Source', value: 'ClinicalTrials.gov' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.clinicaltrials, 'https://clinicaltrials.gov/study/NCT01720446')],
    related: [{ id: 'MOL-000005', label: 'Semaglutide' }],
  },
  {
    id: 'PUB-000003',
    collection: 'publications',
    portal: 'research',
    name: 'Once-weekly semaglutide in adults with overweight or obesity',
    kicker: 'Publication / 2021',
    summary:
      'PubMed record PMID 33567185 for the STEP 1 trial publication. Metadata only; a publication is a source to read, not a general treatment recommendation.',
    identifiers: [
      { label: 'Publication ID', value: 'PUB-000003' },
      { label: 'PMID', value: '33567185' },
      { label: 'DOI', value: '10.1056/NEJMoa2032183' },
    ],
    fields: [
      { label: 'Journal', value: 'The New England Journal of Medicine' },
      { label: 'Publication date', value: '2021-03-18' },
      { label: 'Publication type', value: 'Randomised controlled trial report' },
      { label: 'Authors', value: 'Wilding JPH, Batterham RL, Calanna S, et al.' },
    ],
    verification: 'partially_verified',
    updated: '2026-12-17',
    sources: [at(SOURCES.pubmed, 'https://pubmed.ncbi.nlm.nih.gov/33567185/')],
    related: [
      { id: 'MOL-000005', label: 'Semaglutide' },
      { id: 'TRIAL-000001', label: 'STEP 1 — semaglutide in overweight or obesity' },
    ],
  },
  {
    id: 'SITE-000001',
    collection: 'sites',
    portal: 'market',
    name: 'Sample API manufacturing site — Europe A',
    kicker: 'Manufacturing site / sample record',
    summary:
      'A sample manufacturing-site record linked to a sample manufacturer. Site identity, GMP scope and product qualification are separate; this record is not a certificate.',
    identifiers: [
      { label: 'Site ID', value: 'SITE-000001' },
      { label: 'Manufacturer', value: 'MFR-000001' },
    ],
    fields: [
      { label: 'Site type', value: 'API manufacturing site — sample' },
      { label: 'Country', value: 'Europe — sample entry' },
      { label: 'GMP scope', value: 'Sample scope; no certificate verified' },
    ],
    verification: 'sample',
    updated: '2026-12-17',
    sources: [SOURCES.internal],
    related: [{ id: 'MFR-000001', label: 'Sample API manufacturer — Europe' }],
  },
  {
    id: 'SITE-000002',
    collection: 'sites',
    portal: 'market',
    name: 'Sample API manufacturing site — Europe B',
    kicker: 'Manufacturing site / sample record',
    summary:
      'A second sample site of the same sample manufacturer, showing why a company record and a site record should not be collapsed into one capability badge.',
    identifiers: [
      { label: 'Site ID', value: 'SITE-000002' },
      { label: 'Manufacturer', value: 'MFR-000001' },
    ],
    fields: [
      { label: 'Site type', value: 'API manufacturing site — sample' },
      { label: 'Country', value: 'Europe — sample entry' },
      { label: 'GMP scope', value: 'Sample scope; no certificate verified' },
    ],
    verification: 'sample',
    updated: '2026-12-17',
    sources: [SOURCES.internal],
    related: [{ id: 'MFR-000001', label: 'Sample API manufacturer — Europe' }],
  },
  {
    id: 'SITE-000003',
    collection: 'sites',
    portal: 'market',
    name: 'Sample peptide site — Asia',
    kicker: 'Manufacturing site / sample record',
    summary:
      'A sample site record linked to an Asia-based sample manufacturer. Product scope and regulatory references must be checked at the site level, not inferred from the company.',
    identifiers: [
      { label: 'Site ID', value: 'SITE-000003' },
      { label: 'Manufacturer', value: 'MFR-000002' },
    ],
    fields: [
      { label: 'Site type', value: 'Peptide manufacturing site — sample' },
      { label: 'Country', value: 'Asia — sample entry' },
      { label: 'GMP scope', value: 'Sample scope; no certificate verified' },
    ],
    verification: 'sample',
    updated: '2026-12-17',
    sources: [SOURCES.internal],
    related: [{ id: 'MFR-000002', label: 'Sample peptide manufacturer — Asia' }],
  },
];

export const ENTITY_BY_ID = new Map(ENTITIES.map((entity) => [entity.id, entity]));

export function entitiesForPortal(portal: PortalKey): Entity[] {
  return ENTITIES.filter((entity) => entity.portal === portal);
}

export function entitiesForCollection(collection: CollectionKey): Entity[] {
  return ENTITIES.filter((entity) => entity.collection === collection);
}

export function searchEntities(query: string, portal?: PortalKey | 'all', collection?: CollectionKey | 'all'): Entity[] {
  const q = query.trim().toLowerCase();
  return ENTITIES.filter((entity) => {
    if (portal && portal !== 'all' && entity.portal !== portal) return false;
    if (collection && collection !== 'all' && entity.collection !== collection) return false;
    if (!q) return true;
    const haystack = [
      entity.id,
      entity.name,
      entity.summary,
      entity.kicker ?? '',
      ...entity.identifiers.map((item) => `${item.label} ${item.value}`),
      ...entity.fields.map((item) => `${item.label} ${item.value}`),
    ]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((token) => haystack.includes(token));
  });
}

export function relatedEntities(entity: Entity): { id: string; label: string; entity?: Entity; href?: string }[] {
  return entity.related.map((relation) => {
    const target = ENTITY_BY_ID.get(relation.id);
    return {
      ...relation,
      entity: target,
      href: target ? recordPath(target.portal, target.collection, target.id) : undefined,
    };
  });
}

export function collectionCount(collection: CollectionKey): number {
  return ENTITIES.filter((entity) => entity.collection === collection).length;
}

export function portalCount(portal: PortalKey): number {
  return entitiesForPortal(portal).length;
}

export function collectionLabel(collection: CollectionKey): string {
  return COLLECTIONS[collection].label;
}
