import { AppError } from "../utils/app-errors.js";

async function createTransaction(request, reply) {
    // const { pg } = request.server;
    const client = await request.server.pg.connect();
    const {listingId , sellerId, buyerId, price} = request.body;
    const findListing = `
        SELECT id AS listing , user_id AS user 
        FROM listings 
        WHERE id = $1 AND state != 'cancelled' AND state != 'sold'
    `;
    const createTransaction = `
        INSERT INTO transactions (listing_id, buyer_id, seller_id, price)
        VALUES($1, $2, $3 , $4)
        RETURNING *;
    `;
    const updateListing = `
        UPDATE listings
        SET state = 'sold'
        WHERE id = $1
    `;
    try{
        await request.jwtVerify();
        const { id } = request.user;
        if ( buyerId === sellerId)
            throw new AppError(`Seller and buyer cannot be the same`, 'BAD_REQUEST');
        await client.query('BEGIN');
        const { rows: listing} = await client.query(findListing,[listingId]);
        if(listing.length === 0)
            throw new AppError(`${listingId} not founded in db`, 'NOT_FOUND');
        if(id !== listing[0].user)
                  throw new AppError(`${id} not allow`, 'FORBIDDEN' );
        const { rows: transaction} = await client.query(createTransaction,[listingId, buyerId, sellerId, price]);
        client.query(updateListing,[listingId]);
        await client.query('COMMIT');
        return {"status": "success", "message": "Transaction created successfully", "data": listing[0]};
    }catch(error)
    {
        switch(error.code){
        case "22P02":
        case "NOT_FOUND":
            reply.code(404).send({
            "status": "error",
            "message": error.message,
            "code": 404
            });
        break;
        case "FST_JWT_NO_AUTHORIZATION_IN_COOKIE":
        case "FST_JWT_AUTHORIZATION_TOKEN_INVALID":
            reply.code(401).send({
            "status":"error",
            "message": "Unauthorized: Invalid or expired token",
            "code" : 401});
        break;
        case "FORBIDDEN":
        reply.code(403).send({
            "status":"error",
            "message": "You do not have permission to modify this listing",
            "code" : 403});
        break;
        case "BAD_REQUEST":
            reply.code(400).send({
            "status":"error",
            "message": "Seller and buyer cannot be the same",
            "code" : 400});
        break;
        default:
            reply.status(500).send({
            "status": "error", 
            "message":"Internal Server Error", 
            "code":500});
        }

    }finally{
        client.release();
    }
}

export default {createTransaction};