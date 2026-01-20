CREATE TABLE IF NOT EXISTS photos (
    if SERIAL NOT NULL,
    listing_id UUID REFERENCES listings(id),
    path VARCHAR(355) NOT NULL
)
