DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'unique_listing_path') THEN
        ALTER TABLE photos ADD CONSTRAINT unique_listing_path UNIQUE(listing_id, path);
     END IF;
END $$;

DO $$
BEGIN
    ALTER TABLE listings DROP CONSTRAINT IF EXISTS check_listing_state;
    ALTER TABLE listings ADD CONSTRAINT check_listing_state
        CHECK (state IN ('pending','reserved', 'sold','cancelled'));
    END $$;

DO $$
BEGIN
    ALTER TABLE transactions DROP COLUMN IF EXISTS state CASCADE;
END $$;