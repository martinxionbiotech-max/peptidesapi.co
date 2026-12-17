-- Phase 3/4 analytics and Phase 5 supplier entities.
alter table entities drop constraint if exists entities_entity_type_check;
alter table entities add constraint entities_entity_type_check check (entity_type in (
  'molecule','api_product','modification','process','material','equipment','analytical_method',
  'manufacturer','supplier','site','target','publication','clinical_trial','patent',
  'regulatory_record','document','rfq','procurement_record','market_signal','quality_record'
));
alter table entity_relationships drop constraint if exists entity_relationships_relation_check;
alter table entity_relationships add constraint entity_relationships_relation_check check (relation in (
  'has_api_product','has_modification','synthesised_by','uses_material','uses_equipment',
  'produced_at','manufactured_by','studied_in','targets','claimed_in','regulated_by',
  'mentions','related_molecule','has_site','has_signal','has_quality_record','has_document',
  'uses_method','has_supplier'
));
