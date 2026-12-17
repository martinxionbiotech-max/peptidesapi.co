import type { CollectionKey } from './site';

export interface CollectionGuide {
  heading: string;
  paragraphs: string[];
  stance: string;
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
    stance: 'Molecule records anchor identity across suppliers and documents. We use them to confirm that two parties mean the same substance—not to assume a particular grade or product exists. Their value lies in names, registry identifiers and sequence or structure notation, which establish chemical reference rather than batch performance. That judgement has a limit: salts, terminal amides, stereocentres, disulfide bonds and modification sites can alter identity, so an apparent match stays provisional until a controlled specification confirms the exact form.',
  },
  products: {
    heading: 'Product records are not offers or COAs',
    paragraphs: [
      'An API product record connects a molecule to a catalogue entry, a proposed route, a manufacturer category and available quality or document metadata. It describes the shape of a commercial record: product family, grade, salt form, purity display and document status. It is not a quotation, a current price, an availability promise or a lot-specific certificate of analysis.',
      'A catalogue purity figure is a display convention, not a measured result. A supplier should confirm the specification, method, site, batch number and COA for the lot being offered. If a product page has no batch or site evidence, the correct next step is a documented request, not an inference from the product title.',
    ],
    stance: 'A product listing belongs to the catalogue layer, so we never read it as a quotation, live offer or lot release. Family, grade, salt form, purity display and document status are useful for locating candidates, yet none establishes availability, price or measured batch quality. We can assess a specific offer only when the supplier provides its batch number, manufacturing site, specification, method and COA; absent that lot-level evidence, the product record remains a lead for inquiry.',
  },
  modifications: {
    heading: 'Modifications change the substance',
    paragraphs: [
      'Modification records describe the chemical changes that turn a parent peptide into a different development candidate: lipidation, pegylation, cyclisation, terminal amidation or unusual residues. A modification is part of identity and part of the manufacturing problem; it can change solubility, stability, route selection and the analytical method.',
      'Do not compare two products by the parent sequence alone. Check whether the modification site, linker, lipid chain, salt and protecting strategy are specified. A modification record can show the relationship; the supplier\'s controlled specification and the analytical data must show what was actually made.',
    ],
    stance: 'Comparing peptides by parent sequence alone misleads us whenever a lipidation, pegylation, cyclisation, terminal amidation or unusual residue changes the substance. Those modifications alter solubility, stability, route choice and analytics, so we examine the site, linker, lipid chain, salt and protecting strategy before equating two products. The limit is evidentiary: a modification record can show lineage or intent, but we accept factual equivalence only when the supplier\'s controlled specification and analytical data define what was made.',
  },
  quality: {
    heading: 'Quality records distinguish a requirement from a result',
    paragraphs: [
      'Quality records describe a test, method, acceptance criterion and record kind. They are used to show how a specification differs from a reported batch result, and to make the kind of evidence visible. A manufacturer specification can exist before a lot is made; a batch COA describes one lot at one point in time.',
      'A specification record should never be read as a release result, and a COA should not be generalised to a future batch or another site. For a quality decision, ask for the current specification, the lot COA, the method, the testing laboratory, the sampling basis and the deviation history. The platform record helps frame the request; it does not replace those documents.',
    ],
    stance: 'Specifications and batch results must stay separate in our reviews: a requirement can exist before a lot is made, whereas a COA reports one lot at one point in time. Keeping the record kind visible prevents an acceptance criterion from being mistaken for a release result. The exception is a current lot COA tied to the offered batch, site, method and testing laboratory; even that supports one decision, and we still do not carry it forward to another batch or site without new evidence.',
  },
  documents: {
    heading: 'Document metadata and access boundaries',
    paragraphs: [
      'Document records hold metadata about a certificate, specification, safety data sheet or controlled file: type, title, visibility, status and storage reference. They exist so a reader can see that a document family exists without exposing a restricted file in the public web root.',
      'Visibility is part of the record. A restricted document requires an authorised role and a short-lived signed URL; a public metadata page is not a public download. Report a missing or mismatched document through the correction route rather than guessing a filename or a storage path.',
    ],
    stance: 'For us, a document record establishes metadata and access conditions, not the truth of the underlying file. Knowing the type, title, visibility, status and storage reference lets us distinguish a public catalogue entry from a restricted controlled document without exposing the file itself. We see an exception only when an authorised role retrieves the actual document through a short-lived signed URL and confirms its version; until then, we use the record to frame a request rather than treat it as the controlled file.',
  },
  regulatory: {
    heading: 'Guidance, filings and approvals are different objects',
    paragraphs: [
      'Regulatory records describe a guidance document, a filing or a public status reference with an authority, jurisdiction and scope. They help a reader find the official instrument and understand what kind of statement it is. A guidance document is not an approval; a DMF filing is not a marketing authorisation; a site certificate is not a product approval.',
      'Check the issuing authority, the date, the scope and the object of the record before using it. A company-level recognition does not establish that every site or product is covered. The official register and the controlled product documents remain the decision source.',
    ],
    stance: 'We judge regulatory records by the object and scope they actually cover, beginning with the issuing authority, date and jurisdiction, because a guidance document, filing, company-level recognition and product approval are different instruments; none can stand in for another during our review. The exception is an official register entry or controlled product document whose stated scope matches the site and object under consideration; outside that match, we treat the record only as a route to the primary instrument.',
  },
  targets: {
    heading: 'Targets are research context, not product claims',
    paragraphs: [
      'Target records connect a peptide to a receptor, enzyme or biological pathway and to the public identifiers used in research. They are a navigation aid for understanding why a molecule appears in a programme; they are not evidence that a product acts on the target in humans or that a clinical benefit follows.',
      'Use the identifier and the cited publication or database page to check the target identity. A target association can be supported by a sequence, a binding study or a programme record; the record should state which kind of evidence it represents and avoid turning an association into an indication claim.',
    ],
    stance: 'Target associations orient our research; they do not justify a claim that a molecule acts on a receptor, enzyme or pathway in humans or delivers clinical benefit. We use public identifiers and linked database or publication pages to verify what entity is named and why it sits in a programme, without converting that link into an indication claim. One exception is a review that returns to the cited evidence and checks its type, design and limitations; the target record alone stays a navigational aid.',
  },
  publications: {
    heading: 'Publication metadata is a pointer to a paper',
    paragraphs: [
      'A publication record holds bibliographic metadata — journal, date, authors, DOI or PMID — and a link to the source. It tells a reader that a paper exists and what type of study it reports. It does not summarise every result, endorse the conclusion or establish that the finding applies to a particular product.',
      'Read the abstract, the methods, the analysis population and the limitations in the paper. Where a registry record exists, compare the registered endpoint with the published analysis. A publication is a source to evaluate, not a standalone claim.',
    ],
    stance: 'As bibliographic pointers, publication records send us to a paper rather than settle what it found. Journal, date, authors, DOI or PMID and the source link help us locate the study and identify its type. They do not assess its methods, results or relevance to a specific product. We make an exception only after reading the paper\'s methods, analysis population and limitations and, where available, comparing them with a registry entry; even then, our judgement stays bounded by that study\'s context.',
  },
  trials: {
    heading: 'Registry records describe studies, not success',
    paragraphs: [
      'Trial records carry a registry identifier, sponsor, phase, status, population and a link to the registry entry. They are useful for finding the protocol and the results section and for checking whether a study is ongoing, completed or terminated. They do not prove efficacy, safety or regulatory approval.',
      'Read the primary endpoint, the analysis population and the posted results. A completed status can mean the last visit occurred, not that the primary endpoint was met. Keep the registry record, the publication and any product claim separate in a decision file.',
    ],
    stance: 'Our reading of a trial record turns on its design, endpoints and posted results, not on registry status alone. Registry identifiers, sponsors, phases, populations and links help us find the protocol. Yet \'completed\' means only that the last visit occurred; it does not tell us whether an endpoint was met. Only where the record points to analysable results, with a clear primary endpoint and analysis population, can we support an efficacy or safety judgement; otherwise we keep it as study metadata.',
  },
  patents: {
    heading: 'Patent publication is not legal status',
    paragraphs: [
      'Patent records describe a publication or family reference and its jurisdiction where known. They help a reader find the technical disclosure and the claimed subject matter. A published application is not a granted patent, and a granted patent is not a freedom-to-operate conclusion.',
      'Check the current legal status, the claims, the priority date and the jurisdictions with a patent professional before relying on a record. The platform does not provide a validity, infringement or freedom-to-operate opinion.',
    ],
    stance: 'Patent publications show us what was disclosed or claimed. They tell us nothing authoritative about current legal status, validity, infringement or freedom to operate. Publication and family references with known jurisdiction help us find the document, yet an application is not a grant and even a grant requires a status check. Our limit is firm: only a patent professional\'s review of the claims, priority date, jurisdictions and current legal status can carry us beyond discovery.',
  },
  processes: {
    heading: 'Process records are conceptual, not manufacturing instructions',
    paragraphs: [
      'Process records describe a route such as solid-phase synthesis, liquid-phase synthesis or purification: the principle, typical stages, critical parameters and quality attributes. They are designed to help a buyer ask better technical questions and compare route assumptions; they are not validated manufacturing instructions.',
      'Route suitability depends on sequence, length, modifications, scale, equipment, impurity profile and analytical control. A conceptual process record cannot establish GMP compliance, capacity or a validated process. Ask a supplier for the site-specific process description and change-control history.',
    ],
    stance: 'Our use of process records stays conceptual: because they describe principles, stages, critical parameters and quality attributes rather than validated manufacturing instructions, they can sharpen our technical questions about a route but cannot prove GMP compliance, capacity or validation. The exception is a supplier\'s site-specific process description and change-control history for the actual product and scale; only that controlled evidence, not the concept, supports a manufacturing judgement.',
  },
  materials: {
    heading: 'Material identity and qualification are separate',
    paragraphs: [
      'Material records cover resins, amino-acid building blocks, coupling reagents, solvents and chromatography media. They identify what a material is and why it matters to a route. A chemical identity or a certificate of analysis does not establish that the material is qualified for a specific process.',
      'Particle size, solvent grade, vendor, lot and storage can change process performance. Treat a material change as a change-control question and ask which grade and site are qualified for the intended process. A record is a starting point for the material specification, not the specification itself.',
    ],
    stance: 'Material identity is where our assessment begins, while process qualification is where it must end: resins, building blocks, coupling reagents, solvents and chromatography media are defined by chemical identity and role, yet particle size, solvent grade, vendor, lot and storage can shift performance. We treat a grade or vendor change as a change-control question; only a site-qualified specification for the intended process lets us accept the material for that use.',
  },
  equipment: {
    heading: 'Equipment records describe capability classes',
    paragraphs: [
      'Equipment records describe a class of equipment such as a peptide synthesiser, a preparative HPLC system or an LC-MS instrument. They help a reader understand what unit operations a site may have and what analytical capability a method may require. They are not an asset register or a capacity guarantee.',
      'A capability class does not prove that a site owns a specific model, that it is qualified for a product or that it is available for a campaign. Ask for the site equipment list, calibration and qualification status, and the scale that is actually qualified.',
    ],
    stance: 'Capability classes, not an asset register, are what equipment records give us. Knowing that a synthesiser, preparative HPLC system or LC-MS instrument is relevant helps us frame unit-operation and analytical questions. A class label, however, says nothing about a specific model, qualification status or availability. We depart from that limit only when the site\'s equipment list, calibration and qualification status, and qualified scale substantiate the claim for the intended campaign.',
  },
  methods: {
    heading: 'Analytical methods answer specific questions',
    paragraphs: [
      'Method records explain a technique such as reversed-phase HPLC, LC-MS, amino-acid analysis or residual-solvent GC: its principle, typical application and limitations. They help a buyer read a certificate or specification and ask whether the method fits the attribute being measured.',
      'A method platform is not a validated method for a particular peptide. Resolution, column, mobile phase, sample preparation, response factors and acceptance criteria are product-specific. Check the method number and validation status in the supplier\'s controlled document before comparing results.',
    ],
    stance: 'When we read a method record, we look for how the analytical technique works and where it fits, never mistaking a technique platform for a validated procedure on a particular peptide. The principle, typical application and limitations help us judge whether reversed-phase HPLC, LC-MS, amino-acid analysis or residual-solvent GC suits the attribute being measured. Our exception is narrow: only the supplier\'s controlled method, with its number, validation status, sample preparation and acceptance criteria, can support that comparison.',
  },
  manufacturers: {
    heading: 'Manufacturer records are company-level leads',
    paragraphs: [
      'Manufacturer records describe a company role, public identity, location and public source references. They are a directory starting point for a supplier review. A company-level record does not establish that a site is GMP-certified, that a product is approved or that a capability claim is current.',
      'Separate the legal entity, the site and the product. Ask for the site address, the site scope, the product-specific specification and the quality agreement. If a manufacturer record has only a website as its source, treat it as an introduction, not a qualification.',
    ],
    stance: 'A manufacturer record is a company-level introduction for our supplier review, not evidence of site GMP certification, product approval or current capability. Legal entity, public identity, location and source references let us locate the company, but they do not establish that a particular site or product is covered. We make an exception only when site address, site scope, product-specific specification and quality agreement connect the company to the intended operation; a website-only source remains an introduction, not a qualification.',
  },
  sites: {
    heading: 'Sites carry the scope that companies cannot',
    paragraphs: [
      'Site records identify a physical manufacturing, laboratory or warehouse location and its relationship to a legal manufacturer. They exist because a company certificate, a product approval and a GMP scope rarely apply uniformly across every site or line.',
      'Check the site address, the site-specific scope and the current regulatory record. A company-level recognition or a site certificate does not automatically cover a product made at another site. Ask for the site-level document and compare it with the legal manufacturer record.',
    ],
    stance: 'We start every site review from the physical address and its relationship to the legal manufacturer. Company-wide certificates and product approvals rarely resolve local manufacturing scope. Site-specific scope and the current regulatory record show what may actually be covered at that location. We do not extend a recognition from another site; the exception is a current site-level document that explicitly includes the product, line and activity under evaluation.',
  },
  suppliers: {
    heading: 'Supplier roles are not quality roles',
    paragraphs: [
      'Supplier records distinguish distributors, agents, reagent suppliers, equipment suppliers and analytical service providers. These roles matter for the commercial chain and for accountability, but they are not interchangeable with the manufacturer or the quality unit.',
      'Ask who manufactured the batch, which site made it and who is responsible for the quality release. A distributor can provide a route to a manufacturer; it cannot replace the manufacturer\'s technical file or the site\'s regulatory record. A sample supplier record is not a recommendation.',
    ],
    stance: 'Mapping the commercial chain is what supplier records let us do; a supplier role is not a quality role. Distributors, agents, reagent suppliers, equipment suppliers and analytical service providers occupy different positions, so we trace the batch to its manufacturer, manufacturing site and quality-release owner rather than relying on the intermediary\'s label. The exception is traceability: when those links are documented, the record can guide our inquiry, though a sample entry never becomes our recommendation.',
  },
  signals: {
    heading: 'Signals are hypotheses, not purchase orders',
    paragraphs: [
      'Signal records describe public procurement or demand indicators, such as a tender, a programme announcement or an inferred opportunity. They are useful for monitoring a market and framing a question. They are not confirmed demand, a purchase order or a supplier commitment.',
      'A signal should carry a source date and a scope. Check the original notice, the buyer, the quantity and the eligibility conditions before acting. If a record is marked inferred or illustrative, treat it as a lead for research only.',
    ],
    stance: 'An opportunity notice or inferred lead alerts us to possible demand, never to a purchase order or supplier commitment. Source date, buyer, quantity, eligibility conditions and scope help us frame market questions, while records marked inferred or illustrative stay useful only for research. We can elevate a signal in our assessment when the original notice verifies those details; even then, it remains demand evidence to monitor, not a confirmed order.',
  },
};
