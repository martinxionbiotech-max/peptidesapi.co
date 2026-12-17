-- Trigram similarity for duplicate candidate review. Similarity is a review
-- signal, never an automatic merge instruction.
create extension if not exists pg_trgm;
create index if not exists entities_name_trgm_idx on entities using gin (name gin_trgm_ops);
