import type { CollectionKey } from './site';

export interface CollectionGuide {
  heading: string;
  paragraphs: string[];
}

// Editorial guides shown on collection indexes. They explain the record family
// and the decision boundary; they do not replace a record-specific source.
export const COLLECTION_GUIDES: Record<CollectionKey, CollectionGuide> = {
  molecules: {
    heading: 'What a molecule record can and cannot answer',
    paragraphs: [
      'A molecule record is the identity anchor for the four databases. It holds names, registry identifiers, a sequence or structure notation and links to products, targets, processes and research records. Use it to confirm that two suppliers or two documents are discussing the same chemical substance, not to assume that a commercial product exists in a particular grade.',
      'Identity can change with a salt, a terminal amide, a lipidation site, a disulfide connectivity or a stereocentre. A CAS number, a formula and a sequence answer different questions; none of them is a batch release. Where a field is marked sample or unverified, treat it as a prompt for a document request rather than a purchasing fact.',
    ],
  },
  products: {
    heading: 'Product records are not offers or COAs',
    paragraphs: [
      'An API product record connects a molecule to a catalogue entry, a proposed route, a manufacturer category and available quality or document metadata. It describes the shape of a commercial record: product family, grade, salt form, purity display and document status. It is not a quotation, a current price, an availability promise or a lot-specific certificate of analysis.',
      'A catalogue purity figure is a display convention, not a measured result. A supplier should confirm the specification, method, site, batch number and COA for the lot being offered. If a product page has no batch or site evidence, the correct next step is a documented request, not an inference from the product title.',
    ],
  },
  modifications: {
    heading: 'Modifications change the substance',
    paragraphs: [
      'Modification records describe the chemical changes that turn a parent peptide into a different development candidate: lipidation, pegylation, cyclisation, terminal amidation or unusual residues. A modification is part of identity and part of the manufacturing problem; it can change solubility, stability, route selection and the analytical method.',
      'Do not compare two products by the parent sequence alone. Check whether the modification site, linker, lipid chain, salt and protecting strategy are specified. A modification record can show the relationship; the supplier\'s controlled specification and the analytical data must show what was actually made.',
    ],
  },
  quality: {
    heading: 'Quality records distinguish a requirement from a result',
    paragraphs: [
      'Quality records describe a test, method, acceptance criterion and record kind. They are used to show how a specification differs from a reported batch result, and to make the kind of evidence visible. A manufacturer specification can exist before a lot is made; a batch COA describes one lot at one point in time.',
      'A specification record should never be read as a release result, and a COA should not be generalised to a future batch or another site. For a quality decision, ask for the current specification, the lot COA, the method, the testing laboratory, the sampling basis and the deviation history. The platform record helps frame the request; it does not replace those documents.',
    ],
  },
  documents: {
    heading: 'Document metadata and access boundaries',
    paragraphs: [
      'Document records hold metadata about a certificate, specification, safety data sheet or controlled file: type, title, visibility, status and storage reference. They exist so a reader can see that a document family exists without exposing a restricted file in the public web root.',
      'Visibility is part of the record. A restricted document requires an authorised role and a short-lived signed URL; a public metadata page is not a public download. Report a missing or mismatched document through the correction route rather than guessing a filename or a storage path.',
    ],
  },
  regulatory: {
    heading: 'Guidance, filings and approvals are different objects',
    paragraphs: [
      'Regulatory records describe a guidance document, a filing or a public status reference with an authority, jurisdiction and scope. They help a reader find the official instrument and understand what kind of statement it is. A guidance document is not an approval; a DMF filing is not a marketing authorisation; a site certificate is not a product approval.',
      'Check the issuing authority, the date, the scope and the object of the record before using it. A company-level recognition does not establish that every site or product is covered. The official register and the controlled product documents remain the decision source.',
    ],
  },
  targets: {
    heading: 'Targets are research context, not product claims',
    paragraphs: [
      'Target records connect a peptide to a receptor, enzyme or biological pathway and to the public identifiers used in research. They are a navigation aid for understanding why a molecule appears in a programme; they are not evidence that a product acts on the target in humans or that a clinical benefit follows.',
      'Use the identifier and the cited publication or database page to check the target identity. A target association can be supported by a sequence, a binding study or a programme record; the record should state which kind of evidence it represents and avoid turning an association into an indication claim.',
    ],
  },
  publications: {
    heading: 'Publication metadata is a pointer to a paper',
    paragraphs: [
      'A publication record holds bibliographic metadata — journal, date, authors, DOI or PMID — and a link to the source. It tells a reader that a paper exists and what type of study it reports. It does not summarise every result, endorse the conclusion or establish that the finding applies to a particular product.',
      'Read the abstract, the methods, the analysis population and the limitations in the paper. Where a registry record exists, compare the registered endpoint with the published analysis. A publication is a source to evaluate, not a standalone claim.',
    ],
  },
  trials: {
    heading: 'Registry records describe studies, not success',
    paragraphs: [
      'Trial records carry a registry identifier, sponsor, phase, status, population and a link to the registry entry. They are useful for finding the protocol and the results section and for checking whether a study is ongoing, completed or terminated. They do not prove efficacy, safety or regulatory approval.',
      'Read the primary endpoint, the analysis population and the posted results. A completed status can mean the last visit occurred, not that the primary endpoint was met. Keep the registry record, the publication and any product claim separate in a decision file.',
    ],
  },
  patents: {
    heading: 'Patent publication is not legal status',
    paragraphs: [
      'Patent records describe a publication or family reference and its jurisdiction where known. They help a reader find the technical disclosure and the claimed subject matter. A published application is not a granted patent, and a granted patent is not a freedom-to-operate conclusion.',
      'Check the current legal status, the claims, the priority date and the jurisdictions with a patent professional before relying on a record. The platform does not provide a validity, infringement or freedom-to-operate opinion.',
    ],
  },
  processes: {
    heading: 'Process records are conceptual, not manufacturing instructions',
    paragraphs: [
      'Process records describe a route such as solid-phase synthesis, liquid-phase synthesis or purification: the principle, typical stages, critical parameters and quality attributes. They are designed to help a buyer ask better technical questions and compare route assumptions; they are not validated manufacturing instructions.',
      'Route suitability depends on sequence, length, modifications, scale, equipment, impurity profile and analytical control. A conceptual process record cannot establish GMP compliance, capacity or a validated process. Ask a supplier for the site-specific process description and change-control history.',
    ],
  },
  materials: {
    heading: 'Material identity and qualification are separate',
    paragraphs: [
      'Material records cover resins, amino-acid building blocks, coupling reagents, solvents and chromatography media. They identify what a material is and why it matters to a route. A chemical identity or a certificate of analysis does not establish that the material is qualified for a specific process.',
      'Particle size, solvent grade, vendor, lot and storage can change process performance. Treat a material change as a change-control question and ask which grade and site are qualified for the intended process. A record is a starting point for the material specification, not the specification itself.',
    ],
  },
  equipment: {
    heading: 'Equipment records describe capability classes',
    paragraphs: [
      'Equipment records describe a class of equipment such as a peptide synthesiser, a preparative HPLC system or an LC-MS instrument. They help a reader understand what unit operations a site may have and what analytical capability a method may require. They are not an asset register or a capacity guarantee.',
      'A capability class does not prove that a site owns a specific model, that it is qualified for a product or that it is available for a campaign. Ask for the site equipment list, calibration and qualification status, and the scale that is actually qualified.',
    ],
  },
  methods: {
    heading: 'Analytical methods answer specific questions',
    paragraphs: [
      'Method records explain a technique such as reversed-phase HPLC, LC-MS, amino-acid analysis or residual-solvent GC: its principle, typical application and limitations. They help a buyer read a certificate or specification and ask whether the method fits the attribute being measured.',
      'A method platform is not a validated method for a particular peptide. Resolution, column, mobile phase, sample preparation, response factors and acceptance criteria are product-specific. Check the method number and validation status in the supplier\'s controlled document before comparing results.',
    ],
  },
  manufacturers: {
    heading: 'Manufacturer records are company-level leads',
    paragraphs: [
      'Manufacturer records describe a company role, public identity, location and public source references. They are a directory starting point for a supplier review. A company-level record does not establish that a site is GMP-certified, that a product is approved or that a capability claim is current.',
      'Separate the legal entity, the site and the product. Ask for the site address, the site scope, the product-specific specification and the quality agreement. If a manufacturer record has only a website as its source, treat it as an introduction, not a qualification.',
    ],
  },
  sites: {
    heading: 'Sites carry the scope that companies cannot',
    paragraphs: [
      'Site records identify a physical manufacturing, laboratory or warehouse location and its relationship to a legal manufacturer. They exist because a company certificate, a product approval and a GMP scope rarely apply uniformly across every site or line.',
      'Check the site address, the site-specific scope and the current regulatory record. A company-level recognition or a site certificate does not automatically cover a product made at another site. Ask for the site-level document and compare it with the legal manufacturer record.',
    ],
  },
  suppliers: {
    heading: 'Supplier roles are not quality roles',
    paragraphs: [
      'Supplier records distinguish distributors, agents, reagent suppliers, equipment suppliers and analytical service providers. These roles matter for the commercial chain and for accountability, but they are not interchangeable with the manufacturer or the quality unit.',
      'Ask who manufactured the batch, which site made it and who is responsible for the quality release. A distributor can provide a route to a manufacturer; it cannot replace the manufacturer\'s technical file or the site\'s regulatory record. A sample supplier record is not a recommendation.',
    ],
  },
  signals: {
    heading: 'Signals are hypotheses, not purchase orders',
    paragraphs: [
      'Signal records describe public procurement or demand indicators, such as a tender, a programme announcement or an inferred opportunity. They are useful for monitoring a market and framing a question. They are not confirmed demand, a purchase order or a supplier commitment.',
      'A signal should carry a source date and a scope. Check the original notice, the buyer, the quantity and the eligibility conditions before acting. If a record is marked inferred or illustrative, treat it as a lead for research only.',
    ],
  },
};
