CREATE TABLE IF NOT EXISTS listings (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(15,2) NOT NULL,
    state TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    location GEOMETRY(POINT) NOT NULL,
    
    CONSTRAINT check_listing_state
    CHECK (state IN ('pending','sold','cancelled'))
);
