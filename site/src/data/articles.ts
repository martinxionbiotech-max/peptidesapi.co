import type { PortalKey } from './site';

export interface ArticleSource {
  label: string;
  url: string;
  note?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  portal: PortalKey;
  date: string;
  readingTime: string;
  summary: string;
  sections: ArticleSection[];
  sources: ArticleSource[];
  related: string[];
  faq?: { question: string; answer: string }[];
}

export const ARTICLES: Article[] = [
  {
    id: 'KN-000001',
    slug: 'peptide-api-specification-vs-coa',
    title: 'Peptide API specification vs batch COA',
    description:
      'A specification describes the required quality profile; a batch COA reports what was measured for one lot. The difference matters when a buyer reads a peptide catalogue.',
    portal: 'data',
    date: '2026-12-15',
    readingTime: '5 min',
    summary:
      'A peptide API specification is the agreed target profile. A certificate of analysis is a lot-specific report. Confusing the two turns a catalogue value into a promise the batch may not meet.',
    sections: [
      {
        heading: 'Two documents, two jobs',
        paragraphs: [
          'A specification is a control document. It states the tests, acceptance criteria and methods that a product is expected to meet. It can exist before a batch is made, and it can be revised through a change-control process.',
          'A certificate of analysis (COA) is a report for a specific lot. It records the results obtained for that lot, the methods used and the date of testing. A COA can only describe the material that was sampled; it cannot establish the quality of a future batch.',
        ],
      },
      {
        heading: 'Where catalogue values fit',
        paragraphs: [
          'A catalogue purity display, such as >99%, is a commercial summary. It may be a target, a typical value or a display convention. It is not a batch result and it does not tell you the method, the sample, the impurities or the date.',
          'The same applies to a grade label. "GMP grade" is not a single analytical result; it points to a manufacturing and documentation scope that must be checked for the specific site, product and lot. Read the exact certificate and scope instead of treating a badge as a test.',
        ],
      },
      {
        heading: 'A buyer checklist',
        paragraphs: ['When a supplier sends a specification and a COA, compare them field by field before treating the lot as released.'],
        bullets: [
          'Does the COA identify the lot, the manufacturing site, the test date and the method for each result?',
          'Does the measured result meet the specification criterion, or is the specification being used as a substitute for a result?',
          'Are identity, purity, related substances, water, counter-ion and residual solvents reported under separate headings?',
          'If a test is "not tested" or "customer request", is that gap acceptable for the intended use?',
        ],
      },
      {
        heading: 'What this means for the database',
        paragraphs: [
          'peptidesapi.co stores a product specification and a batch result as different record types. A quality record carries its kind: published reference, manufacturer specification, reported batch result or independently verified result. A specification row never fills a batch field.',
          'The boundary is not administrative. It decides whether a number can be used in a deviation investigation, a supplier qualification or a regulatory submission. Where the evidence is missing, the record shows a gap rather than a plausible number.',
        ],
      },
            {"heading": "A worked comparison, without invented results", "paragraphs": ["Consider a hypothetical specification for a peptide API. It lists identity by mass spectrometry, purity by HPLC, water by Karl Fischer and residual solvents by GC, with acceptance criteria for each. A COA for one lot repeats the tests, adds the measured values, the methods, the lot number and the test date.", "The specification answers \"what must be true?\" The COA answers \"what was measured on this lot?\" If the COA reports a result outside the specification, the lot is not automatically rejected by the database; the deviation must be investigated and dispositioned by the responsible quality function. A catalogue page cannot make that decision."]},
      {"heading": "What to store in a data platform", "paragraphs": ["A data platform should keep the specification version, the analytical method, the acceptance criterion and the source of each criterion. For a batch, it should keep the lot identifier, the measured value, the method, the testing laboratory and the document reference.", "When those fields are separate, a reader can ask a precise question: is this a requirement, a historical result or a published reference? The answer changes how much weight the number can carry in a supplier qualification or a quality investigation."]},
      {"heading": "In our view", "paragraphs": ["In our view, a buyer should ask for the specification first and the lot COA second. The specification tells you what the supplier controls; the COA tells you what happened on one batch. If a supplier cannot separate the two documents, treat the catalogue purity figure as a conversation opener, not a release decision — unless the intended use is exploratory and the lot is fully traceable."]},
    ],
    sources: [
      { label: 'ICH Q7 — GMP guide for active pharmaceutical ingredients', url: 'https://database.ich.org/sites/default/files/Q7%20Guideline.pdf' },
      { label: 'EMA — Guideline on development and manufacture of synthetic peptides', url: 'https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-development-manufacture-synthetic-peptides_en.pdf' },
    ],
    faq: [{"question": "Does a purity specification prove that a batch meets that purity?", "answer": "No. A specification is a requirement; the batch result comes from a lot-specific COA with a method and a measured value."}, {"question": "Can a catalogue purity figure be used in supplier qualification?", "answer": "It can start a conversation, but it is not a batch result. Ask for the specification, the lot COA and the analytical method before relying on it."}],
    related: ['API-000005', 'MOL-000005', 'REG-000002'],
  },
  {
    id: 'KN-000002',
    slug: 'peptide-identity-cas-sequence-formula',
    title: 'Peptide identity: CAS, sequence, formula, CID',
    description:
      'CAS numbers, amino-acid sequences, molecular formulas and PubChem CIDs answer different identity questions. A peptide record needs the right identifier for the right check.',
    portal: 'data',
    date: '2026-12-15',
    readingTime: '6 min',
    summary:
      'Identity fields are not interchangeable. A CAS number is a registry identifier, a sequence defines the alphabet of a peptide, a formula describes composition and a CID points to a PubChem record.',
    sections: [
      {
        heading: 'Four identifiers, four questions',
        paragraphs: [
          'A CAS number identifies a chemical substance registration. It is useful for procurement and regulatory cross-checks, but it does not tell you the sequence, the salt form, the impurity profile or the manufacturing route.',
          'An amino-acid sequence describes the order of residues in a peptide. It is the most direct identity statement for a synthetic peptide, but it still does not by itself define the counter-ion, disulfide connectivity, lipidation site or stereochemistry.',
        ],
      },
      {
        heading: 'Formula and database records',
        paragraphs: [
          'A molecular formula gives the elemental composition. It cannot distinguish isomers, sequences, modification sites or salt forms. A PubChem CID points to a particular PubChem record; the record is a reference, not a certificate of the material in a supplier\'s warehouse.',
          'This is why a molecule page separates identifiers from commercial product fields. Changing a salt, a lipid chain or a terminal modification can produce a different substance and a different set of identity records.',
        ],
      },
      {
        heading: 'What a sample record can show',
        paragraphs: [
          'In the Phase 1 data set, Oxytocin is included with a CAS number, molecular formula, molecular weight, PubChem CID, ChEMBL identifier, DrugBank identifier and sequence. The record is a demonstration of structure, not a release certificate for a batch.',
          'Semaglutide adds a longer sequence notation and a lipidation relationship. The example shows why a single "formula" field is not enough: the product discussion also needs the modification, the counter-ion and the analytical methods.',
        ],
      },
      {
        heading: 'Checklist before matching a supplier',
        paragraphs: ['Before accepting that two peptide records describe the same material, check the fields that can change the substance.'],
        bullets: [
          'Sequence and stereochemistry, including D-amino acids where relevant.',
          'N- or C-terminal modifications, disulfide connectivity, lipidation and conjugation.',
          'Salt or counter-ion form and hydration state.',
          'The exact CAS entry and whether it covers the salt or only the parent peptide.',
          'The supplier\'s analytical methods for identity, purity and related substances.',
        ],
      },
            {"heading": "Where names mislead", "paragraphs": ["Product names are commercial labels. The same name can be used for a free base and a salt, for a parent peptide and a lipidated analogue, or for a research-grade material and an API-grade material. A name alone is not a specification and should not be used as the only match key.", "A useful record therefore keeps synonyms next to the canonical identity, but does not merge two entities just because the names look similar. Merging requires an editorial decision based on sequence, modification, salt and source evidence."]},
      {"heading": "An identity packet for a quotation", "paragraphs": ["A practical way to avoid ambiguity is to attach an identity packet to every quotation: the peptide name, sequence or structure reference, terminal modifications, salt form, CAS entry if available, a public database identifier and the analytical methods proposed for identity and purity.", "The packet does not need to be long. It needs to make the same substance comparable across suppliers. If one quote cannot supply the packet, that absence is itself useful information about the level of documentation behind the price."]},
      {"heading": "In our view", "paragraphs": ["In our view, the sequence, salt and modification should travel together in any supplier comparison. A CAS number alone is not a match. When a quotation omits the terminal amide, lipidation site or counter-ion, ask for a written identity packet; if the supplier cannot supply one, compare the quote with a documented alternative before choosing on price."]},
    ],
    sources: [
      { label: 'PubChem', url: 'https://pubchem.ncbi.nlm.nih.gov/' },
      { label: 'ChEMBL', url: 'https://www.ebi.ac.uk/chembl/' },
      { label: 'UniProt', url: 'https://www.uniprot.org/' },
    ],
    faq: [{"question": "Is a CAS number enough to confirm two peptide materials are identical?", "answer": "No. Sequence, salt form, terminal modifications, disulfide connectivity and stereochemistry can change the substance without changing a commercial name."}, {"question": "What should a supplier identity packet contain?", "answer": "The sequence or structure reference, terminal modifications, salt form, available registry identifiers and the analytical methods proposed for identity and purity."}],
    related: ['MOL-000001', 'MOL-000004', 'MOL-000005'],
  },
  {
    id: 'KN-000003',
    slug: 'spps-vs-lpps-route-selection',
    title: 'SPPS vs LPPS: route selection for peptides',
    description:
      'Solid-phase and liquid-phase synthesis solve different problems. Route selection depends on sequence, modification, scale, solubility and the purification burden — not on a slogan.',
    portal: 'tech',
    date: '2026-12-15',
    readingTime: '6 min',
    summary:
      'SPPS builds a chain on an insoluble support; LPPS works in solution. The right route is a process-development decision, not a universal ranking.',
    sections: [
      {
        heading: 'What SPPS is good at',
        paragraphs: [
          'Solid-phase peptide synthesis anchors the growing chain on a resin. Excess reagents can be washed away between steps, which makes chain elongation convenient to automate and scale in the laboratory.',
          'The same design creates constraints: aggregation on resin, difficult couplings, resin cost and a cleavage step that can generate side products. A route that works for a short linear peptide may not transfer unchanged to a long, hydrophobic or heavily modified sequence.',
        ],
      },
      {
        heading: 'When solution chemistry enters the picture',
        paragraphs: [
          'Liquid-phase synthesis keeps the peptide and reagents in solution. It can be useful for fragment coupling, short peptides or hybrid routes where solid-phase elongation is inefficient. The trade-off is a greater purification burden between steps and a stronger dependence on solubility.',
          'A hybrid route can combine solid-phase fragment preparation with solution-phase assembly. It is not a shortcut around process development; it adds decisions about fragment purity, coupling efficiency and the point at which the fragments are joined.',
        ],
      },
      {
        heading: 'Questions that decide the route',
        paragraphs: ['The route should follow the molecule and the target product profile, not the other way around.'],
        bullets: [
          'Length, hydrophobicity and tendency to aggregate.',
          'Terminal modifications, lipidation, cyclisation and disulfide pattern.',
          'Required purity and the impurity profile that must be controlled.',
          'Scale, resin cost, solvent consumption and equipment fit.',
          'Analytical methods available for in-process and final control.',
        ],
      },
      {
        heading: 'What this means for a buyer',
        paragraphs: [
          'A supplier that can describe its route selection is not necessarily better than one that cannot; the useful question is whether the route is linked to the specification and the batch data. Ask which steps are critical, which impurities are route-related and how the process is controlled.',
          'The process page on this platform is a conceptual map. It does not provide validated conditions, and a diagram cannot replace a site-specific process description and change-control record.',
        ],
      },
            {"heading": "How route choices appear in a quotation", "paragraphs": ["A quotation that says only \"synthesis\" hides the route. A more useful response separates the resin or fragment strategy, the coupling steps that are considered difficult, the purification stage and the analytical controls. It also identifies which raw materials are custom or single-source.", "None of that guarantees a successful scale-up. It does show whether the supplier has thought about the molecule rather than applying one template to every sequence. The buyer can then ask which assumptions would change the price or timeline."]},
      {"heading": "A route is not a quality system", "paragraphs": ["Selecting SPPS or LPPS does not by itself establish GMP compliance, data integrity or batch consistency. Those are properties of the site, the quality system and the evidence. The process record and the quality record therefore remain separate in this platform.", "For a development program, the useful comparison is not \"which route is modern?\" but \"which route gives a controllable impurity profile at the required scale with the available analytical methods?\" The answer is product-specific."]},
      {"heading": "In our view", "paragraphs": ["In our view, route selection should follow the molecule and the evidence, not a preference for a technology label. For a short linear peptide, SPPS is usually the easier development path; for a long or highly modified sequence, the fragmentation and purification burden may change the answer. Ask which assumptions drive the quote, then test them at the agreed scale."]},
    ],
    sources: [
      { label: 'EMA — Guideline on development and manufacture of synthetic peptides', url: 'https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-development-manufacture-synthetic-peptides_en.pdf' },
    ],
    faq: [{"question": "Does liquid-phase synthesis always suit a long peptide?", "answer": "No. Route selection depends on sequence, fragment solubility, scale, equipment and purification burden; it should be tested rather than assumed."}, {"question": "Why is SPPS common for short peptides?", "answer": "Stepwise elongation on a solid support makes washing and separation easier, but resin loading, reagent volumes and scale-up economics remain product-specific."}],
    related: ['PROC-000001', 'PROC-000002', 'MAT-000002'],
  },
  {
    id: 'KN-000004',
    slug: 'material-identity-vs-process-qualification',
    title: 'Material identity is not process qualification',
    description:
      'A CAS number, grade and supplier certificate do not prove that a raw material is qualified for a specific peptide process. Identity and qualification are different records.',
    portal: 'tech',
    date: '2026-12-15',
    readingTime: '5 min',
    summary:
      'A material can be chemically identified and still be unqualified for a given process, site or product. The gap is a qualification record, not a missing CAS number.',
    sections: [
      {
        heading: 'The identity layer',
        paragraphs: [
          'Identity answers what the material is: its chemical name, CAS number where applicable, formula, grade and supplier. For a class entry such as Fmoc-protected amino acids, identity also depends on the individual amino acid and protecting group. The class name is not a single substance.',
          'A supplier certificate supports a lot of that material. It does not establish that the material is compatible with a particular synthesis, a particular scale or a particular regulatory scope.',
        ],
      },
      {
        heading: 'The qualification layer',
        paragraphs: [
          'Qualification answers a different question: has this material been evaluated and accepted for this process, at this site, for this product? The answer depends on specifications, impurities, handling, storage, supplier controls and change history.',
          'A qualification can be conditional. It can be limited to one grade or one manufacturing site. It can be withdrawn after a supplier change. None of that is visible if a database stores only "CAS 000-00-0" and a purity percentage.',
        ],
      },
      {
        heading: 'Why the distinction protects a program',
        paragraphs: ['A material change that looks minor on a certificate can change the impurity profile, hydration, particle size or residual solvent. Process risk is managed through the qualification record.'],
        bullets: [
          'Keep identity data and qualification data in separate tables or fields.',
          'Record the process, site, grade and specification behind each qualification.',
          'Link a supplier change to a review, not just to an updated catalogue row.',
          'Do not describe a material as "GMP grade" without the scope and evidence.',
        ],
      },
      {
        heading: 'What the platform records',
        paragraphs: [
          'In the TECH database, a material identity record and a material qualification record are separate. The sample entries are marked sample: they show the model, not a qualification decision.',
          'This design is deliberately conservative. A reader can see that DMF is a process solvent, but the page will not tell them that a particular lot of DMF is qualified for a particular GMP process unless that claim has its own evidence.',
        ],
      },
            {"heading": "A change-control example", "paragraphs": ["Suppose a supplier changes the particle size of a chromatography resin or the residual solvent specification of a coupling reagent. The chemical identity may remain the same, but the process performance, impurity profile or drying time can change.", "A robust quality system treats that as a change to be assessed, not as an administrative update. The material record can show the new lot and specification; the qualification record should show whether the process and product remain within the validated state."]},
      {"heading": "What a buyer should ask", "paragraphs": ["Ask which grade and specification are qualified for the intended process, which site and which product the qualification covers, and whether the supplier will notify changes before shipment. A certificate alone does not answer those questions.", "In a public database, the safest presentation is to show the identity fields and explicitly state that qualification is not established for a given process. That is more useful than an unqualified \"pharma grade\" label because it tells the reader what still needs to be checked."]},
      {"heading": "In our view", "paragraphs": ["In our view, a material certificate is the beginning of a qualification question, not the end. The same chemical identity can behave differently after a particle-size, solvent or vendor change. Buyers should ask which grade and site are qualified for their process, and whether the supplier will notify a change before shipment; an unqualified “pharma grade” label is less useful than a scoped answer."]},
    ],
    sources: [
      { label: 'ICH Q7 — GMP guide for active pharmaceutical ingredients', url: 'https://database.ich.org/sites/default/files/Q7%20Guideline.pdf' },
    ],
    faq: [{"question": "Does a material COA show that the material is qualified for my process?", "answer": "No. It reports a lot against a specification. Qualification depends on grade, site, process and change control."}, {"question": "What should a supplier notify before changing a resin or reagent?", "answer": "Any change that could affect process performance or the impurity profile should be assessed under change control before it affects a regulated batch."}],
    related: ['MAT-000001', 'MAT-000004', 'PROC-000001'],
  },
  {
    id: 'KN-000005',
    slug: 'clinical-trial-registry-record',
    title: 'What a clinical trial registry record proves',
    description:
      'A registry ID, phase and status describe a study. They do not establish efficacy or approval. Reading a trial record means reading its scope, sponsor, indication and source date.',
    portal: 'research',
    date: '2026-12-15',
    readingTime: '5 min',
    summary:
      'Clinical trial registries are study records, not product claims. A completed phase 3 trial is a development milestone, not a regulatory conclusion.',
    sections: [
      {
        heading: 'What is in the registry',
        paragraphs: [
          'A registry record normally includes an identifier, title, sponsor, indication, phase, status, countries and endpoints. It may include enrollment and results in separate fields. Those fields describe the study; they do not establish that a product is safe, effective or approved.',
          'Trial status also belongs to a specific registry entry, sponsor and jurisdiction. "Phase 3" in one indication does not transfer to another indication, and "completed" does not mean the result was positive.',
        ],
      },
      {
        heading: 'How to read the record',
        paragraphs: ['Start with the scope, then check the evidence behind any claim being made about the trial.'],
        bullets: [
          'Which indication and population are enrolled?',
          'What are the primary endpoints and when are they measured?',
          'Is the status current, and when was the registry record last updated?',
          'Are results posted, and do they match the sponsor\'s summary?',
          'Is the claim about the molecule, a specific product, a formulation or a combination?',
        ],
      },
      {
        heading: 'A record, not a recommendation',
        paragraphs: [
          'In this platform, a trial record is linked to a molecule and carries its registry ID, sponsor, phase, status and indication. The record is marked as a registry citation; it is not a treatment recommendation or a comparative ranking.',
          'The two sample trials in the Phase 1 data set — NCT03548935 and NCT03987919 — are present to show the relationship model. Their presence does not mean that a product is approved or that one molecule is superior to another.',
        ],
      },
            {"heading": "Status, results and conclusions are different fields", "paragraphs": ["A trial can be marked completed because the last participant visit occurred, even if the results have not been posted or the primary endpoint was not met. A results table, when present, also needs to be read with its analysis population and statistical plan.", "This is why a research database should link the registry record to the publication and to the molecule, but keep each source separate. The publication may report a different analysis than the registry summary; both can be useful, and neither should be collapsed into a single \"proven\" badge."]},
      {"heading": "A citation, not a claim", "paragraphs": ["When a UI shows a trial, it should display the registry ID, sponsor, phase, status and indication, and make the source link obvious. If the record is used in a commercial conversation, the claim should name the trial and the population rather than generalising to the molecule.", "The absence of a trial record is not evidence of absence of research. It may simply mean the registry was not searched or the study is not registered in that jurisdiction. A useful platform says what it searched and when."]},
      {"heading": "In our view", "paragraphs": ["In our view, a registry record is best read as a pointer to a protocol and a results section, not as a verdict. Check the phase, status, population and whether results are posted; then read the publication and the analysis population. For sourcing, the registry tells you who ran the study and what was measured, not whether the product is available or approved."]},
    ],
    sources: [
      { label: 'ClinicalTrials.gov — NCT03548935', url: 'https://clinicaltrials.gov/study/NCT03548935' },
      { label: 'ClinicalTrials.gov — NCT03987919', url: 'https://clinicaltrials.gov/study/NCT03987919' },
    ],
    faq: [{"question": "Does a ClinicalTrials.gov entry prove that a treatment works?", "answer": "No. It records the design and status of a study. Efficacy requires reading the results and the publication in context."}, {"question": "Which trial fields should a buyer check first?", "answer": "The NCT identifier, sponsor, phase, status, population, primary endpoint and whether results or publications are available."}],
    related: ['TRIAL-000001', 'TRIAL-000002', 'MOL-000005'],
  },
  {
    id: 'KN-000006',
    slug: 'reading-peptide-manufacturer-record',
    title: 'Reading a peptide manufacturer capability record',
    description:
      'Manufacturer, CDMO, distributor, agent and service provider are different roles. A useful company record separates the role from the claimed capability and the evidence.',
    portal: 'market',
    date: '2026-12-15',
    readingTime: '5 min',
    summary:
      'A capability statement is not a qualification. The useful questions are who owns the site, what the site is qualified to do and which public source supports the claim.',
    sections: [
      {
        heading: 'Role first',
        paragraphs: [
          'A company may manufacture an API, develop a process, distribute a product, represent another manufacturer or provide analytical testing. Those roles carry different responsibilities and different evidence. A directory that labels every company a "manufacturer" destroys that distinction.',
          'A distributor may hold a product but not own the manufacturing site. A CDMO may develop a process for a client and not sell the same product under its own label. A raw-material supplier may be qualified by a manufacturer without being a GMP API site itself.',
        ],
      },
      {
        heading: 'What the capability claim needs',
        paragraphs: ['For a capability claim to be useful, the record should make the scope visible.'],
        bullets: [
          'Company role and, where relevant, the site that holds the capability.',
          'Technology and scale claimed, with the source and date.',
          'Which products or families are in scope, and which are not.',
          'Public certifications or inspections, with the issuing body and scope.',
          'Whether the record has been verified or is a company-supplied statement.',
        ],
      },
      {
        heading: 'Evidence over logo walls',
        paragraphs: [
          'Logos, "GMP" badges and broad claims are weak evidence. A site-specific certificate number, an authority database entry or an official company document is stronger. Even then, the record should say what the source verifies and what it does not.',
          'In the Phase 1 market data, company records are explicitly marked as sample. That prevents the layout from being mistaken for a supplier recommendation. The next phase will replace them with reviewed public records and keep the verification state attached.',
        ],
      },
            {"heading": "Role and site are separate fields", "paragraphs": ["A company may have several sites, and each site may hold a different GMP scope. A headquarters address is not a manufacturing site, and a site certificate is not a product approval. The company record should therefore point to the specific site and scope rather than merging them into one badge.", "The same discipline applies to distributors and agents. Their value is commercial and logistical; it is not a substitute for the manufacturer's technical file or the site's regulatory record."]},
      {"heading": "A useful directory record", "paragraphs": ["A useful company record separates what the company says about itself from what an external source confirms. It includes the source URL, the retrieval date and the verification state. If the only source is the company website, the record can say so without pretending that it is independent.", "For a buyer, that is enough to start a conversation and decide which documents to request. It is not enough to qualify a supplier, which requires site, product and batch-specific evidence."]},
      {"heading": "In our view", "paragraphs": ["In our view, separate the company, the site and the product before trusting a capability claim. A manufacturer with a strong website may still have a single qualified site and a narrow product scope. Ask for site-level evidence and the person accountable for quality; if the answer stays at company level, keep the record in the “contact first” column rather than the “qualified” column."]},
    ],
    sources: [
      { label: 'FDA — Drug Establishments / inspection dashboards', url: 'https://www.fda.gov/drugs/drug-approvals-and-databases' },
      { label: 'EMA — EudraGMDP database', url: 'https://eudragmdp.ema.europa.eu/inspections/displayHome.do' },
    ],
    faq: [{"question": "Does a company certificate cover every site and product?", "answer": "No. A certificate has a site and a scope. Check the site, scope, product and current status rather than a company-level badge."}, {"question": "How is a distributor different from a manufacturer?", "answer": "A distributor is a commercial channel. It may not manufacture the batch or hold the quality responsibility attributed to the site."}],
    related: ['MFR-000001', 'MFR-000002', 'MFR-000003'],
  },
  {
    id: 'KN-000007',
    slug: 'dmf-filing-is-not-approval',
    title: 'A DMF filing is not an approval',
    description:
      'A Drug Master File is a confidential submission that may be referenced by another application. It is not a marketing authorisation and it does not make every product from a site approved.',
    portal: 'data',
    date: '2026-12-15',
    readingTime: '4 min',
    summary:
      'Regulatory records need an authority, a scope and a status. A DMF filing, a GMP certificate and a product approval are three different facts.',
    sections: [
      {
        heading: 'Different regulatory objects',
        paragraphs: [
          'A DMF filing is a submission to an authority that can be referenced by a marketing application. The filing itself is not an approval of a product. A GMP certificate belongs to a site and a scope of activity. A marketing authorisation belongs to a product, an indication and a jurisdiction.',
          'A database that collapses all three into "approved" makes a procurement decision look safer than it is. The right record keeps authority, jurisdiction, regulatory category, status, reference URL and scope in separate fields.',
        ],
      },
      {
        heading: 'Questions a regulatory record should answer',
        paragraphs: ['When reading a regulatory record, look for the object being regulated before looking at the status badge.'],
        bullets: [
          'What is the authority and jurisdiction?',
          'Is the record about a molecule, a product, a site, a filing or a guidance document?',
          'What is the exact status, and what does the official source say?',
          'What is the scope and effective date?',
          'When was the source last checked?',
        ],
      },
      {
        heading: 'Guidance is not approval',
        paragraphs: [
          'The EMA guideline on synthetic peptides and ICH Q7 are guidance references. They help a development team frame quality expectations, but they do not approve a company, a site or a product. The Phase 1 DATA database includes them as regulatory guidance records, not as product approvals.',
          'If a supplier says "FDA approved" or "EMA approved" for a peptide API, ask which product, which indication, which applicant and which official register. If the answer is a DMF number or a GMP certificate, the claim is being used more broadly than the evidence allows.',
        ],
      },
            {"heading": "How to check a regulatory claim", "paragraphs": ["Start with the exact claim. Is it about a product approval, a site certification, a DMF filing or a guidance document? Then find the official register or document that covers that object. A regulator's database entry will normally identify the holder, site, scope and date.", "If the only available evidence is a PDF certificate or a sales slide, record it as a company-supplied document and verify it separately. A document can be authentic and still be limited in scope; the scope is part of the evidence."]},
      {"heading": "What to record", "paragraphs": ["A regulatory record should store authority, jurisdiction, category, status, reference URL, publication or effective date, last verification date and a scope note. It should also link to the specific molecule, product or site it concerns.", "That structure prevents the most common error in peptide sourcing: turning a filing or a site certificate into a statement that a product is \"approved\" everywhere. The record should make the narrower truth easier to see."]},
      {"heading": "In our view", "paragraphs": ["In our view, the useful question is not “do you have a DMF?” but “what exactly does the filing cover, who holds it and can we reference it?” A DMF is a confidential filing that a regulator reviews in connection with an application; it is not an approval. Buyers should record the holder, type, site and scope, and verify the claim through the official route."]},
    ],
    sources: [
      { label: 'FDA — Drug Master Files', url: 'https://www.fda.gov/drugs/forms-submission-requirements/drug-master-files-dmfs' },
      { label: 'EMA — Guideline on synthetic peptides', url: 'https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-development-manufacture-synthetic-peptides_en.pdf' },
    ],
    faq: [{"question": "Does a Drug Master File mean the FDA approved the product?", "answer": "No. A DMF is a confidential filing reviewed in connection with an application; it is not an approval of a product or supplier."}, {"question": "What should a buyer record about a DMF claim?", "answer": "The holder, DMF type, site, scope, current status and how the supplier expects a customer to reference it; verify through the official route."}],
    related: ['REG-000001', 'REG-000002', 'API-000005'],
  },
  {
    id: 'KN-000008',
    slug: 'four-questions-peptide-sourcing',
    title: 'Four questions behind a peptide sourcing decision',
    description:
      'A peptide sourcing decision is not only a price question. Identity, evidence, process and supplier scope each change what a buyer can rely on after the order.',
    portal: 'market',
    date: '2026-12-15',
    readingTime: '5 min',
    summary:
      'Use four database views as four questions: what is the molecule, what supports the claim, how is it made and who is accountable for the site?',
    sections: [
      {
        heading: '1. What exactly is the molecule?',
        paragraphs: [
          'Start with the molecule record, not the product name. Check the sequence or chemical identity, terminal modifications, salt form, stereochemistry and any lipidation or conjugation. A product name can be reused across salts, grades and regions.',
          'If two quotes use the same name but different CAS entries or sequences, they may not be interchangeable. Clarify the identity before comparing price or lead time.',
        ],
      },
      {
        heading: '2. What evidence is attached?',
        paragraphs: [
          'A specification says what the product should be. A batch COA says what was measured for one lot. A regulatory record says what an authority published. Each has a different evidentiary weight, and none replaces the others.',
          'Ask for the document, not a summary of the document. If a field is "not tested", note the gap and decide whether the intended use can tolerate it.',
        ],
      },
      {
        heading: '3. How is it made?',
        paragraphs: [
          'The route influences the impurity profile, the equipment and the scale. SPPS, LPPS and hybrid routes are not interchangeable labels; they imply different process controls and analytical needs.',
          'A capability statement should be tied to a site and a scope. A company that performs GMP release testing is not necessarily the site that manufactures the API.',
        ],
      },
      {
        heading: '4. Who is accountable?',
        paragraphs: [
          'Distinguish the manufacturer, the CDMO, the distributor and the agent. Ask who owns the manufacturing site, who releases the batch and who will handle a deviation or recall.',
          'The useful record is not the longest profile; it is the one that makes the accountable entity, the site and the evidence easy to find. That is the purpose of connecting DATA, RESEARCH, TECH and MARKET through one identity.',
        ],
      },
            {"heading": "A four-column working note", "paragraphs": ["A simple way to compare suppliers is to make four columns: identity, evidence, process and accountability. Under identity, record the sequence or structure, salt and modifications. Under evidence, record the specification, COA and regulatory references. Under process, record the route and critical controls. Under accountability, record the manufacturer, site and responsible quality contact.", "The columns are not a score. They expose gaps. A quote that is strong on price but blank on identity and site accountability is not comparable with a complete quote; it is a different level of information."]},
      {"heading": "When to walk away", "paragraphs": ["Walk away, or at least pause, when a supplier cannot state who manufactures the batch, when a specification is presented as a COA, when a regulatory claim has no scope, or when a capability claim cannot be tied to a site. Those are not paperwork details; they determine who is accountable if something goes wrong.", "The platform does not make the decision for the buyer. It organizes the questions so that the decision is made with the evidence visible."]},
      {"heading": "In our view", "paragraphs": ["In our view, the four-column comparison — identity, evidence, process and accountability — is more useful than a single supplier score. A low price with blank identity and site fields is not a cheaper offer; it is a different risk. Require the missing fields before ranking quotes, and keep a written note of which assumptions would change the decision."]},
    ],
    sources: [
      { label: 'ICH Q7 — GMP guide for active pharmaceutical ingredients', url: 'https://database.ich.org/sites/default/files/Q7%20Guideline.pdf' },
      { label: 'EMA — Guideline on development and manufacture of synthetic peptides', url: 'https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-development-manufacture-synthetic-peptides_en.pdf' },
    ],
    faq: [{"question": "What four columns should be used to compare peptide quotations?", "answer": "Identity, evidence, process and accountability. The columns expose missing information rather than producing a single score."}, {"question": "What should make a buyer pause before choosing a supplier?", "answer": "No named manufacturer or site, a specification presented as a batch COA, a regulatory claim without scope or a capability claim not tied to a site."}],
    related: ['MOL-000005', 'API-000005', 'PROC-000001', 'MFR-000001'],
  },
{
  "id": "KN-000009",
  "slug": "china-glp1-peptide-capacity-claims",
  "title": "China GLP-1 peptide capacity claims: what public disclosures show",
  "description": "A practical way to read Chinese capacity, batch-scale and certification statements about GLP-1 peptide APIs without turning company claims into verified supply facts.",
  "portal": "market",
  "date": "2026-12-17",
  "readingTime": "6 min",
  "summary": "Chinese public disclosures can reveal where peptide API capacity is being built, but capacity, batch size, DMF status and GMP scope are different claims. Treat them as leads for a site-level document request, not as a supplier qualification.",
  "sections": [
    {
      "heading": "What is actually public",
      "paragraphs": [
        "Chinese listed-company disclosures, industry news and company websites often describe peptide API capacity in tonnes per year, batch size in kilograms and progress on regulatory filings. These statements are useful for mapping where investment is going. They are not a current inventory, a batch release or an audited utilisation figure.",
        "The source type matters. A company announcement or website is a company claim; an industry article is a secondary summary; a government register or official filing is a primary record. The same sentence can move between these categories, so the page should show which one a number came from."
      ]
    },
    {
      "heading": "Separate capacity from capability",
      "paragraphs": [
        "A capacity number describes a planned or installed throughput. It does not establish which product, grade or site is qualified, whether the line is validated, or whether the output is committed to another customer. A batch-size number is not a yield or a release specification.",
        "Regulatory status is a third layer. A DMF filing, a product approval and a GMP certificate are different objects with different scopes. A company-level statement should not be read as a product approval or as proof that every site and line is covered."
      ]
    },
    {
      "heading": "Questions that make a claim comparable",
      "paragraphs": [
        "Before comparing two suppliers, ask for the site, the product and the year of the figure. Ask whether the number is nameplate or validated capacity, whether it includes cosmetic or custom peptide lines, and whether the product is made in a dedicated or shared workshop.",
        "Then ask for the current specification, a lot-specific COA, the quality agreement and the applicable regulatory reference. If a supplier cannot connect a capacity claim to a site and a product, treat the number as a market signal rather than a sourcing fact."
      ]
    },
    {
      "heading": "What this means for a buyer",
      "paragraphs": [
        "Capacity headlines are most useful for timing a request: they show where competitors are investing and which products are likely to have more than one qualified path over time. They are weakest as a substitute for a site audit, a batch record or a current quotation.",
        "Keep a research note with the source date and the exact wording. When a claim changes, compare the old and new versions rather than merging them into one undated fact."
      ]
    },
    {
      "heading": "In our view",
      "paragraphs": [
        "In our view, a capacity headline should trigger a document request, not a supplier ranking. The useful question is not who claims the largest tonnage but who can connect a specific product, site, grade and current regulatory scope to a batch you can inspect. If that link is missing, keep the claim in the market-intelligence folder and out of the qualified-supplier folder."
      ]
    }
  ],
  "sources": [
    {
      "label": "Cninfo — company snapshot (Sichuan Hexie Shuangma)",
      "url": "https://www.cninfo.com.cn/new/snapshot/companyDetailCn?code=000935",
      "note": "Chinese listed-company disclosure snapshot; company-reported context."
    },
    {
      "label": "ByDrug — domestic peptide industry capacity overview",
      "url": "https://bydrug.pharmcube.com/news/detail/92a0e5245a625e0366dc336b44872629",
      "note": "Chinese industry news; secondary summary, not an audited capacity statement."
    },
    {
      "label": "Phirda — GLP-1 capacity article",
      "url": "https://www.phirda.com/artilce_41908.html?module=trackingCodeGenerator",
      "note": "Chinese industry commentary; claims require original-source review."
    },
    {
      "label": "Chengdu Shengnuo — company website",
      "url": "https://www.snpharm.com/",
      "note": "Company-controlled website; capability statements are company claims."
    }
  ],
  "faq": [
    {
      "question": "Does a Chinese capacity figure prove that a supplier can deliver a peptide API now?",
      "answer": "No. Capacity is a throughput claim, not current inventory or a qualified product offer. Ask for the site, product, grade, current specification and batch documents."
    },
    {
      "question": "Is a DMF filing the same as a product approval?",
      "answer": "No. A DMF is a confidential filing that may be referenced in an application; it is not a marketing authorisation or a batch release."
    }
  ],
  "related": [
    "MOL-000005",
    "MOL-000016",
    "API-000005",
    "MFR-000001"
  ]
},
{
  "id": "KN-000010",
  "slug": "peptide-target-links-family-map",
  "title": "Peptide family links: what a target cross-link proves",
  "description": "How to use receptor cross-links in a peptide database without turning a molecular identity record into an efficacy, safety or regulatory claim.",
  "portal": "research",
  "date": "2026-12-17",
  "readingTime": "6 min",
  "summary": "Receptor cross-links are a map of biological context, not a claim that a peptide treats a disease. This note explains how to read three kinds of links and where the limits sit.",
  "sections": [
    {
      "heading": "Why the cross-link exists",
      "paragraphs": [
        "A peptide identity record answers a narrow question: which molecular entity is this? A target link answers another: which receptor or protease is this peptide used to study? Together they make a family map, but neither record is a clinical claim.",
        "The links in this database are deliberately coarse. They show a molecular family and a plausible receptor context. They do not establish potency, selectivity, signalling bias or a therapeutic indication."
      ]
    },
    {
      "heading": "Three kinds of target links",
      "paragraphs": [
        "First, a direct receptor link: a GnRH analogue and the GnRH receptor, or a melanocortin analogue and MC4R. This is the easiest link to read because the receptor family is part of the peptide class.",
        "Second, a family link: a somatostatin analogue and SSTR2. The peptide may bind several somatostatin receptor subtypes, so a single SSTR2 page is a useful anchor, not a complete selectivity profile.",
        "Third, a protease or channel link: bivalirudin and thrombin, or ziconotide and the N-type calcium channel. These links describe an mechanistic context, not a receptor agonist relationship."
      ]
    },
    {
      "heading": "A small worked map",
      "paragraphs": [
        "The GLP-1/GIP family shows why one peptide can sit beside more than one target. Tirzepatide is linked to GLP1R and GIPR because its public class is a dual GIP/GLP-1 receptor agonist. That does not mean the two links are interchangeable, and it does not establish a clinical advantage.",
        "The GnRH family is an agonist/antagonist cluster: goserelin, leuprolide, triptorelin, histrelin and deslorelin sit on the agonist side, while cetrorelix, degarelix and abarelix sit on the antagonist side. The shared target tells you where to look; the record notes tell you which side of the pharmacology you are reading.",
        "The melanocortin family is another useful cluster: setmelanotide, bremelanotide, melanotan II and afamelanotide reach different melanocortin receptors. A shared MC4R link should not erase those differences."
      ]
    },
    {
      "heading": "How to use a link without overreading it",
      "paragraphs": [
        "Use the link to find a family, then read the record notes and source. Check whether the source is a public identifier record, a company statement or a clinical registry entry. If the link has no source beyond an internal note, treat it as a research lead rather than a finding.",
        "Do not infer affinity, selectivity, dose or safety from a link. If a decision depends on those properties, ask for a primary pharmacology source, a specification and the relevant regulatory document."
      ]
    },
    {
      "heading": "In our view",
      "paragraphs": [
        "In our view, a receptor link is most valuable when it makes a family legible and least valuable when it is used as a shortcut to a conclusion. The map should help a buyer ask a better question about selectivity or site qualification; it should not answer that question on its own."
      ]
    }
  ],
  "sources": [
    {
      "label": "UniProt — GLP1R",
      "url": "https://www.uniprot.org/uniprotkb/P43220",
      "note": "Public target identity record."
    },
    {
      "label": "UniProt — GNRHR",
      "url": "https://www.uniprot.org/uniprotkb/P30968",
      "note": "Public target identity record."
    },
    {
      "label": "UniProt — SSTR2",
      "url": "https://www.uniprot.org/uniprotkb/P30874",
      "note": "Public target identity record."
    },
    {
      "label": "UniProt — MC4R",
      "url": "https://www.uniprot.org/uniprotkb/P32245",
      "note": "Public target identity record."
    }
  ],
  "faq": [
    {
      "question": "Does a target cross-link mean the peptide is approved for that receptor?",
      "answer": "No. A cross-link is a research-context link between a molecular record and a target record. It is not an approval, a clinical claim or a selectivity statement."
    },
    {
      "question": "Can one peptide link to more than one target?",
      "answer": "Yes. Tirzepatide, for example, is linked to GLP1R and GIPR because its public class is a dual GIP/GLP-1 receptor agonist. Each link still needs its own evidence review."
    }
  ],
  "related": [
    "TGT-000001",
    "TGT-000004",
    "TGT-000005",
    "TGT-000015"
  ]
},
{
  "id": "KN-000011",
  "slug": "antimicrobial-peptides-not-one-api-category",
  "title": "Antimicrobial peptides are not one API category",
  "description": "Vancomycin, bacitracin and colistin all look like peptide antibiotics, but their scaffolds, impurity profiles and specifications are not interchangeable.",
  "portal": "tech",
  "date": "2026-12-17",
  "readingTime": "6 min",
  "summary": "Glycopeptide, polypeptide and cyclic lipopeptide antibiotics are often grouped as peptide antibiotics. That grouping is useful for search, but not for specification or sourcing.",
  "sections": [
    {
      "heading": "Three scaffolds, three supply models",
      "paragraphs": [
        "Vancomycin is a glycopeptide with a cross-linked heptapeptide core and sugar residues. Bacitracin is a branched polypeptide mixture. Colistin is a cyclic lipopeptide with a fatty-acyl tail. The word peptide describes a shared chemistry, not a shared manufacturing route or specification.",
        "Many products in this group are fermentation-derived or semi-synthetic. That matters because the impurity profile can include related congeners and fermentation by-products, not only the usual synthetic-peptide deletion sequences."
      ]
    },
    {
      "heading": "A single molecular formula is not the whole product",
      "paragraphs": [
        "PubChem gives an identity record, often for a major component. A commercial glycopeptide or polypeptide antibiotic may be a mixture of closely related components, and pharmacopoeial monographs may control the component pattern rather than a single pure molecule.",
        "For a buyer, the useful specification is therefore not only CAS and formula. It includes the component profile, potency assay, related substances, residual solvents, counter-ion form and the applicable monograph or registration."
      ]
    },
    {
      "heading": "Questions that separate the categories",
      "paragraphs": [
        "Ask whether the material is a single entity or a defined mixture. Ask which component is the reference standard, how potency is assigned and whether the specification follows a pharmacopoeial monograph. Ask whether the route is fermentation, semi-synthesis or synthesis, and which site and line are involved.",
        "These questions matter more than a headline “peptide purity” number. A 98% area-by-area result on one detector may not describe the microbiological potency or the full component profile."
      ]
    },
    {
      "heading": "Where the category still helps",
      "paragraphs": [
        "The category is useful for landscape mapping: it tells you that these products share peptide-like handling, cold-chain or documentation expectations, and that they may sit in a different regulatory and pharmacopoeial world from synthetic GLP-1 analogues.",
        "It is a poor shortcut for supplier equivalence. Two products with the same peptide label may have different scaffolds, different impurity budgets and different release tests."
      ]
    },
    {
      "heading": "In our view",
      "paragraphs": [
        "In our view, “antimicrobial peptide” is a searchable family label, not a qualification. A buyer should split the family by scaffold and monograph before comparing quotations; otherwise a low price may simply be a different component profile or a different regulatory scope."
      ]
    }
  ],
  "sources": [
    {
      "label": "PubChem — Vancomycin (CID 14969)",
      "url": "https://pubchem.ncbi.nlm.nih.gov/compound/14969",
      "note": "Public identity record for vancomycin."
    },
    {
      "label": "PubChem — Bacitracin (CID 439542)",
      "url": "https://pubchem.ncbi.nlm.nih.gov/compound/439542",
      "note": "Public identity record for bacitracin."
    },
    {
      "label": "PubChem — Colistin (CID 5311054)",
      "url": "https://pubchem.ncbi.nlm.nih.gov/compound/5311054",
      "note": "Public identity record for colistin."
    }
  ],
  "faq": [
    {
      "question": "Are vancomycin, bacitracin and colistin the same kind of peptide API?",
      "answer": "No. They are a glycopeptide, a polypeptide mixture and a cyclic lipopeptide respectively. Their scaffolds, impurity profiles and specifications differ."
    },
    {
      "question": "Does a single CAS number fully specify a peptide antibiotic?",
      "answer": "No. A CAS or PubChem record may describe a major component or family; a commercial product can require a component profile, potency assay and monograph-level release tests."
    }
  ],
  "related": [
    "MOL-000089",
    "MOL-000090",
    "MOL-000091"
  ]
},
];

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function articlesForPortal(portal: PortalKey): Article[] {
  return ARTICLES.filter((article) => article.portal === portal);
}
