-- peptidesapi.co — canonical PostgreSQL schema (Phase 1)
-- Run as a migration role. Application roles should not own tables.
create extension if not exists pgcrypto;
create extension if not exists citext;

-- ── Shared identity ───────────────────────────────────────────────────────
create table if not exists entities (
  id text primary key check (id ~ '^[A-Z]{2,6}-[0-9]{6}$'),
  entity_type text not null check (entity_type in (
    'molecule','api_product','modification','process','material','equipment',
    'manufacturer','site','target','publication','clinical_trial','patent',
    'regulatory_record','document','rfq','procurement_record','market_signal','analytical_method','supplier'
  )),
  portal text not null check (portal in ('data','research','tech','market')),
  collection text not null,
  slug text,
  name text not null,
  summary text not null default '',
  verification text not null default 'unverified' check (verification in (
    'verified','partially_verified','unverified','disputed','outdated','archived','sample'
  )),
  review_state text not null default 'draft' check (review_state in (
    'draft','ai_processed','pending_review','verified','published','archived'
  )),
  metadata jsonb not null default '{}'::jsonb,
  search_vector tsvector generated always as (
    to_tsvector('english', coalesce(name, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(metadata::text, ''))
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique (portal, collection, slug)
);
create index if not exists entities_portal_idx on entities(portal, entity_type, verification);
create index if not exists entities_updated_idx on entities(updated_at desc);
create index if not exists entities_search_idx on entities using gin(search_vector);

create table if not exists entity_identifiers (
  id bigserial primary key,
  entity_id text not null references entities(id) on delete cascade,
  scheme text not null check (scheme in ('CAS','PUBCHEM_CID','CHEMBL','DRUGBANK','UNIPROT','DOI','PMID','NCT','PATENT','SKU','INTERNAL')),
  value text not null,
  is_primary boolean not null default false,
  source_id bigint,
  created_at timestamptz not null default now(),
  unique (scheme, value)
);
create index if not exists entity_identifiers_entity_idx on entity_identifiers(entity_id);

create table if not exists entity_aliases (
  id bigserial primary key,
  entity_id text not null references entities(id) on delete cascade,
  alias text not null,
  language text not null default 'en',
  is_searchable boolean not null default true,
  unique (entity_id, alias, language)
);

create table if not exists taxonomy_terms (
  id bigserial primary key,
  scheme text not null,
  code text not null,
  label text not null,
  description text,
  parent_id bigint references taxonomy_terms(id),
  unique (scheme, code)
);

create table if not exists entity_taxonomy (
  entity_id text not null references entities(id) on delete cascade,
  term_id bigint not null references taxonomy_terms(id) on delete cascade,
  role text not null default 'classification',
  primary key (entity_id, term_id, role)
);

-- ── Evidence ──────────────────────────────────────────────────────────────
create table if not exists evidence_sources (
  id bigserial primary key,
  source_key text unique,
  name text not null,
  url text,
  source_type text not null check (source_type in (
    'official_regulator','official_company','scientific_publication','patent_database',
    'clinical_trial_registry','manufacturer_document','independent_industry','secondary_reference','internal_editorial'
  )),
  publication_date date,
  retrieved_date date not null default current_date,
  last_verified_at timestamptz,
  notes text
);

create table if not exists entity_sources (
  entity_id text not null references entities(id) on delete cascade,
  source_id bigint not null references evidence_sources(id) on delete restrict,
  locator text not null default '',
  note text,
  primary key (entity_id, source_id, locator)
);

create table if not exists entity_relationships (
  id bigserial primary key,
  from_id text not null references entities(id) on delete cascade,
  to_id text not null references entities(id) on delete cascade,
  relation text not null check (relation in (
    'has_api_product','has_modification','synthesised_by','uses_material','uses_equipment',
    'produced_at','manufactured_by','studied_in','targets','claimed_in','regulated_by',
    'mentions','related_molecule','has_site','has_signal','has_quality_record','has_document','uses_method','has_supplier'
  )),
  note text,
  confidence text not null default 'unverified' check (confidence in ('high','medium','low','unverified')),
  source_id bigint references evidence_sources(id),
  created_at timestamptz not null default now(),
  unique (from_id, to_id, relation)
);
create index if not exists entity_relationships_from_idx on entity_relationships(from_id, relation);
create index if not exists entity_relationships_to_idx on entity_relationships(to_id, relation);

-- ── DATA ──────────────────────────────────────────────────────────────────
create table if not exists molecules (
  entity_id text primary key references entities(id) on delete cascade,
  preferred_name text not null,
  cas_number text,
  molecular_formula text,
  molecular_weight numeric(12,4),
  molecular_weight_unit text default 'g/mol',
  sequence text,
  sequence_length integer,
  smiles text,
  helm text,
  inchi_key text,
  pubchem_cid text,
  serp_class text,
  record_note text
);

create table if not exists molecule_modifications (
  id bigserial primary key,
  entity_id text not null references entities(id) on delete cascade,
  modification_type text not null,
  site text,
  chemical_description text,
  structural_implication text,
  purpose text,
  evidence_quality text check (evidence_quality in ('high','medium','low','unverified')),
  unique (entity_id, modification_type, site)
);

create table if not exists api_products (
  entity_id text primary key references entities(id) on delete cascade,
  molecule_id text not null references entities(id) on delete restrict,
  product_name text not null,
  product_category text,
  manufacturer_id text references entities(id),
  manufacturing_site_id text references entities(id),
  salt_form text,
  purity_specification text,
  quality_grade text,
  packaging text,
  available_specifications text,
  moq numeric,
  moq_unit text,
  supply_status text,
  production_capability text,
  lead_time text,
  country_of_origin text,
  documentation_status text,
  source_note text
);
create index if not exists api_products_molecule_idx on api_products(molecule_id);

create table if not exists product_specifications (
  id bigserial primary key,
  product_id text not null references api_products(entity_id) on delete cascade,
  parameter text not null,
  value text,
  unit text,
  method text,
  specification_type text not null default 'manufacturer_spec' check (specification_type in ('manufacturer_spec','catalogue_display','published_reference')),
  source_id bigint references evidence_sources(id),
  note text
);

create table if not exists quality_records (
  id bigserial primary key,
  product_id text not null references api_products(entity_id) on delete cascade,
  test_name text not null,
  result text,
  unit text,
  method text,
  record_kind text not null check (record_kind in ('published_reference','manufacturer_spec','reported_batch_result','independently_verified')),
  source_id bigint references evidence_sources(id),
  tested_at date,
  note text
);

create table if not exists batches (
  id bigserial primary key,
  batch_code text not null,
  product_id text not null references api_products(entity_id) on delete restrict,
  manufactured_at date,
  released_at date,
  specification_id bigint references product_specifications(id),
  coa_document_id text,
  status text not null default 'unverified' check (status in ('unverified','released','rejected','archived')),
  unique (batch_code, product_id)
);

create table if not exists documents (
  entity_id text primary key references entities(id) on delete cascade,
  document_type text not null check (document_type in ('COA','HPLC','LCMS','SDS','SPEC','STABILITY','GMP','AUDIT','TDS','OTHER')),
  title text not null,
  storage_key text,
  content_hash text,
  visibility text not null default 'internal' check (visibility in ('public','registered','approved_contact','internal')),
  issued_at date,
  expires_at date,
  source_id bigint references evidence_sources(id)
);

alter table batches add constraint batches_coa_document_fk foreign key (coa_document_id) references documents(entity_id);

create table if not exists regulatory_records (
  entity_id text primary key references entities(id) on delete cascade,
  authority text not null,
  jurisdiction text not null,
  regulatory_category text not null,
  status text not null check (status in ('approved','marketing_authorisation','clinical_trial','dmf_filed','gmp_certificate','withdrawn','suspended','not_applicable','unknown','published_guidance')),
  official_reference_url text,
  publication_date date,
  effective_date date,
  last_verified_at timestamptz,
  scope text,
  molecule_id text references entities(id),
  product_id text references entities(id),
  site_id text references entities(id),
  note text
);

create table if not exists manufacturing_sites (
  entity_id text primary key references entities(id) on delete cascade,
  manufacturer_id text references entities(id),
  site_name text not null,
  country text,
  address text,
  gmp_scope text,
  regulatory_note text
);

-- ── RESEARCH ──────────────────────────────────────────────────────────────
create table if not exists targets (
  entity_id text primary key references entities(id) on delete cascade,
  target_name text not null,
  gene_symbol text,
  uniprot_id text,
  function_summary text
);

create table if not exists publications (
  entity_id text primary key references entities(id) on delete cascade,
  title text not null,
  authors text,
  journal text,
  publication_date date,
  doi text,
  pmid text,
  abstract text,
  source_url text,
  research_category text
);

create table if not exists clinical_trials (
  entity_id text primary key references entities(id) on delete cascade,
  registry_id text not null unique,
  title text not null,
  sponsor text,
  indication text,
  phase text,
  status text,
  countries text,
  enrollment integer,
  primary_endpoints text,
  registry_source text,
  last_updated_date date
);

create table if not exists patents (
  entity_id text primary key references entities(id) on delete cascade,
  patent_number text,
  title text not null,
  applicant text,
  inventors text,
  filing_date date,
  publication_date date,
  jurisdiction text,
  legal_status text,
  claims_summary text,
  source_url text
);

create table if not exists research_links (
  id bigserial primary key,
  molecule_id text not null references entities(id) on delete cascade,
  target_id text references entities(id) on delete cascade,
  publication_id text references entities(id) on delete cascade,
  trial_id text references entities(id) on delete cascade,
  patent_id text references entities(id) on delete cascade,
  relation text not null,
  evidence_note text,
  source_id bigint references evidence_sources(id)
);

-- ── TECH ──────────────────────────────────────────────────────────────────
create table if not exists manufacturing_processes (
  entity_id text primary key references entities(id) on delete cascade,
  process_code text,
  description text,
  scientific_principle text,
  applicable_peptide_types text,
  advantages text,
  limitations text,
  challenges text
);

create table if not exists process_stages (
  id bigserial primary key,
  process_id text not null references manufacturing_processes(entity_id) on delete cascade,
  stage_no integer not null,
  name text not null,
  description text,
  critical_process_parameters text,
  critical_quality_attributes text,
  analytical_control text,
  unique (process_id, stage_no)
);

create table if not exists materials (
  entity_id text primary key references entities(id) on delete cascade,
  standard_name text not null,
  material_category text not null,
  cas_number text,
  molecular_formula text,
  molecular_weight numeric(12,4),
  main_applications text,
  grade text,
  purity_specification text,
  impurity_profile text,
  storage_requirements text,
  shelf_life text,
  regulatory_safety text
);

create table if not exists material_identifiers (
  id bigserial primary key,
  material_id text not null references materials(entity_id) on delete cascade,
  scheme text not null,
  value text not null,
  is_primary boolean not null default false,
  unique (scheme, value)
);

-- Identity and qualification are deliberately separate tables.
create table if not exists material_qualifications (
  id bigserial primary key,
  material_id text not null references materials(entity_id) on delete cascade,
  process_id text references manufacturing_processes(entity_id) on delete set null,
  site_id text references manufacturing_sites(entity_id) on delete set null,
  qualification_status text not null default 'not_qualified' check (qualification_status in ('qualified','conditionally_qualified','not_qualified','unknown')),
  specification_reference text,
  evidence_note text,
  verified_at timestamptz
);

create table if not exists equipment (
  entity_id text primary key references entities(id) on delete cascade,
  equipment_type text not null,
  manufacturer_name text,
  model text,
  operating_principle text,
  capacity text,
  applicable_processes text,
  technical_specifications jsonb default '{}'::jsonb,
  automation_capabilities text,
  qualification_information text,
  official_reference_url text
);

create table if not exists analytical_methods (
  entity_id text primary key references entities(id) on delete cascade,
  method_name text not null,
  analytical_principle text,
  applicable_materials text,
  typical_application text,
  advantages text,
  limitations text,
  equipment_requirements text,
  quality_attributes text,
  reference_text text
);

-- ── MARKET ────────────────────────────────────────────────────────────────
create table if not exists manufacturers (
  entity_id text primary key references entities(id) on delete cascade,
  official_name text not null,
  website text,
  country text,
  address text,
  business_category text,
  main_products text,
  manufacturing_capabilities text,
  certifications_public text,
  public_contact text,
  reference_urls text,
  verification_status text not null default 'unverified'
);

create table if not exists suppliers (
  entity_id text primary key references entities(id) on delete cascade,
  supplier_name text not null,
  supplier_role text not null check (supplier_role in ('manufacturer','distributor','agent','service_provider','equipment_supplier','research_organization')),
  website text,
  country text,
  public_contact text,
  verification_status text not null default 'unverified'
);

create table if not exists procurement_records (
  entity_id text primary key references entities(id) on delete cascade,
  kind text not null check (kind in ('public_demand','direct_inquiry','inferred_opportunity')),
  title text not null,
  molecule_id text references entities(id),
  product_id text references entities(id),
  category text,
  quantity_range text,
  destination text,
  source_date date,
  source_url text,
  notes text
);

create table if not exists market_signals (
  entity_id text primary key references entities(id) on delete cascade,
  signal_type text not null,
  title text not null,
  summary text,
  source_date date,
  source_url text,
  geography text
);

create table if not exists rfqs (
  id uuid primary key default gen_random_uuid(),
  reference text unique,
  molecule_id text references entities(id),
  product_id text references entities(id),
  required_specification text,
  quantity_range text,
  intended_application text,
  destination_market text,
  required_documents text,
  target_delivery text,
  company_name text,
  contact_name text,
  contact_email text not null,
  status text not null default 'new' check (status in ('new','review','qualified','routed','closed','rejected','spam')),
  assigned_to uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists rfq_items (
  id bigserial primary key,
  rfq_id uuid not null references rfqs(id) on delete cascade,
  entity_id text references entities(id),
  item_description text not null,
  quantity numeric,
  unit text,
  specification text,
  note text
);

-- ── Workflow, content and security ────────────────────────────────────────
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email citext unique not null,
  password_hash text not null,
  display_name text,
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists roles (
  id bigserial primary key,
  code text unique not null check (code in ('viewer','editor','reviewer','admin')),
  label text not null
);

create table if not exists permissions (
  id bigserial primary key,
  code text unique not null
);

create table if not exists role_permissions (
  role_id bigint not null references roles(id) on delete cascade,
  permission_id bigint not null references permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table if not exists user_roles (
  user_id uuid not null references users(id) on delete cascade,
  role_id bigint not null references roles(id) on delete cascade,
  primary key (user_id, role_id)
);

create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  token_hash text unique not null,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  ip inet,
  user_agent text
);

create table if not exists data_revisions (
  id bigserial primary key,
  entity_id text not null references entities(id) on delete cascade,
  revision_no integer not null,
  changed_by uuid references users(id),
  change_type text not null check (change_type in ('create','update','verify','publish','archive','relationship')),
  field_name text,
  old_value jsonb,
  new_value jsonb,
  note text,
  created_at timestamptz not null default now(),
  unique (entity_id, revision_no)
);

create table if not exists content_pages (
  id bigserial primary key,
  slug text unique not null,
  title text not null,
  description text,
  body text,
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  updated_by uuid references users(id),
  updated_at timestamptz not null default now()
);

create table if not exists media_assets (
  id bigserial primary key,
  asset_key text unique not null,
  filename text not null,
  portal text,
  entity_id text references entities(id),
  asset_type text not null check (asset_type in ('diagram','illustration','photo','icon','logo','document','social')),
  description text,
  source_method text,
  licence text,
  alt_text text,
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published','archived')),
  created_at timestamptz not null default now()
);

create table if not exists audit_log (
  id bigserial primary key,
  actor_user_id uuid references users(id),
  action text not null,
  target_type text,
  target_id text,
  metadata jsonb default '{}'::jsonb,
  ip inet,
  created_at timestamptz not null default now()
);
create index if not exists audit_log_target_idx on audit_log(target_type, target_id);

create table if not exists backup_runs (
  id bigserial primary key,
  backup_type text not null check (backup_type in ('logical','snapshot','restore_test')),
  status text not null check (status in ('success','failed','partial')),
  started_at timestamptz not null,
  finished_at timestamptz,
  location text,
  notes text
);
