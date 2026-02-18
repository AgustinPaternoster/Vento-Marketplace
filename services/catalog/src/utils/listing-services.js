
export async function saveListingPhotos(pg, idListing, photos) {
    const insertPhotos = `
      INSERT INTO photos (listing_id, path, position)
      VALUES
      ($1, $2, $3)
      RETURNING path, position;
      `;
    const result = [];
    for(const element of photos) {
        const { rows } = await pg.query(insertPhotos,[idListing, element.path, element.position]);
        result.push(rows[0]);
    }
    return result;
}

export async function getListingPhotos(pg, idListing) {
    const selectPhotos = `
        SELECT p.path , p.position
        FROM photos p
        WHERE p.listing_id = $1
    `;
    const { rows } = await pg.query(selectPhotos,[idListing]);
    return rows;
}

