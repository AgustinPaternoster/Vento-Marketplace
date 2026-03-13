DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'unique_listing_path') THEN
        ALTER TABLE photos ADD CONSTRAINT unique_listing_path UNIQUE(listing_id, path);
     END IF;
END $$;