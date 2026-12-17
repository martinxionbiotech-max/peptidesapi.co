export interface MediaAsset {
  id: string;
  filename: string;
  portal: 'platform' | 'data' | 'research' | 'tech' | 'market';
  type: 'diagram' | 'illustration' | 'logo' | 'icon';
  description: string;
  alt: string;
  source: string;
  licence: string;
  reviewed: boolean;
}

export const MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'IMG-000001',
    filename: '/assets/brand/favicon.svg',
    portal: 'platform',
    type: 'logo',
    description: 'Platform mark: a linked-node curve on a navy field.',
    alt: 'Peptides API platform mark',
    source: 'Original platform design',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000002',
    filename: '/assets/diagrams/manufacturing/spps-overview.svg',
    portal: 'tech',
    type: 'diagram',
    description: 'Conceptual SPPS workflow from resin loading to purification.',
    alt: 'Conceptual solid-phase peptide synthesis workflow',
    source: 'Original vector diagram',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000003',
    filename: '/assets/diagrams/manufacturing/api-production-overview.svg',
    portal: 'tech',
    type: 'diagram',
    description: 'Conceptual API production sequence from raw material qualification to release.',
    alt: 'Conceptual peptide API production overview',
    source: 'Original vector diagram',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000004',
    filename: '/assets/diagrams/purification/rp-hplc-workflow.svg',
    portal: 'tech',
    type: 'diagram',
    description: 'Conceptual preparative RP-HPLC purification workflow.',
    alt: 'Conceptual preparative reverse-phase HPLC purification workflow',
    source: 'Original vector diagram',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000005',
    filename: '/assets/diagrams/supply-chain/peptide-value-chain.svg',
    portal: 'market',
    type: 'diagram',
    description: 'Conceptual relationship between RESEARCH, MOLECULE, API PRODUCT, MARKET and TECH records.',
    alt: 'Conceptual peptide value chain diagram',
    source: 'Original vector diagram',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000006',
    filename: '/assets/illustrations/data/molecular-record.svg',
    portal: 'data',
    type: 'illustration',
    description: 'Editorial schematic of a molecule identity record; not a chemical structure.',
    alt: 'Editorial schematic of a molecule identity record',
    source: 'Original vector illustration',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000007',
    filename: '/assets/illustrations/research/target-landscape.svg',
    portal: 'research',
    type: 'illustration',
    description: 'Conceptual evidence network connecting a molecule to targets, trials, publications and patents.',
    alt: 'Conceptual research evidence network',
    source: 'Original vector illustration',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000008',
    filename: '/assets/illustrations/tech/peptide-synthesis-vessel.svg',
    portal: 'tech',
    type: 'illustration',
    description: 'Generic schematic reaction vessel, not a vendor model.',
    alt: 'Generic peptide synthesis vessel schematic',
    source: 'Original vector illustration',
    licence: 'Platform-owned',
    reviewed: true,
  },
  {
    id: 'IMG-000009',
    filename: '/assets/illustrations/market/supply-network.svg',
    portal: 'market',
    type: 'illustration',
    description: 'Abstract network of API manufacturers, materials, equipment, analytical services and markets.',
    alt: 'Abstract peptide supply network',
    source: 'Original vector illustration',
    licence: 'Platform-owned',
    reviewed: true,
  },
];
