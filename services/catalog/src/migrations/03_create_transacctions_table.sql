CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    listing_id UUID REFERENCES listings(id),
    buyer_id UUID NOT NULL,
    seller_id UUID NOT NULL,
    price INT NOT NULL,
    state TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT check_favorites_state
    CHECK (state IN ('pending','completed','cancelled'))
)