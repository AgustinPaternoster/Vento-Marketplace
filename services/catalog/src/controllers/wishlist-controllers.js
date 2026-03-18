import { AppError } from "../utils/app-errors.js";

async function addToWishList(request, reply) {
    const { pg } = request.server;
    const { listingId } = request.body;
    const findListing = `
        SELECT EXISTS(SELECT 1 FROM listings 
        WHERE id = $1 
        AND state != 'sold' AND state != 'cancelled') 
    `;
    const insertToWishlist = `
        INSERT INTO wishlists (listing_id, user_id) 
        VALUES ($1, $2)
        RETURNING listing_id AS "listingId", user_id AS "userId" , created_at as "createdAt" ;
    `;

    try{
        await request.jwtVerify();
        const { id : userId} = request.user;
        const { rows: check } = await pg.query(findListing, [listingId]);
        if(!check[0].exists)
            throw new AppError(`${listingId} not founded in db`, 'NOT_FOUND');
        const { rows: wishlist} = await pg.query(insertToWishlist, [listingId, userId]);
        return {"status": "success","message": `listing added to wishlist`, "data": wishlist[0] };
    }catch(error){
        switch(error.code){
        case "22P02":
        case "NOT_FOUND":
            reply.code(404).send({
            "status": "error",
            "message": error.message,
            "code": 404
            });
        break;
        case '23505':
            reply.code(400).send({
            "status": "error",
            "message": error.message,
            "code": 400
            });
        break;
        case "FST_JWT_NO_AUTHORIZATION_IN_COOKIE":
        case "FST_JWT_AUTHORIZATION_TOKEN_INVALID":
            reply.code(401).send({
            "status":"error",
            "message": "Unauthorized: Invalid or expired token",
            "code" : 401});
        break;
        default:
            reply.status(500).send({
            "status": "error", 
            "message":"Internal Server Error", 
            "code": 500});
        }
    }
}

async function removeFromWishlist(request, reply) {
    const { pg } = request.server;
    const { id: idListing } = request.params;
    const findListing = `
        SELECT user_id as "userId" 
        FROM wishlists 
        WHERE listing_id = $1;
    `;
    const deletewishlist =`
        DELETE FROM wishlists
        WHERE listing_id = $1
        RETURNING listing_id AS "listingId" , user_id AS "userId" , created_at AS "createdAt"
    `;
    try{
        console.log(idListing);
        await request.jwtVerify();
        const { id: userId } = request.user;
        const { rows: wishlist} = await pg.query(findListing, [idListing]);
        console.log(wishlist);
        if( wishlist.length === 0 )
            throw new AppError(`${idListing} not founded in db`, 'NOT_FOUND');
        if( wishlist[0].userId !== userId)
            throw new AppError(`not allow`, 'FORBIDDEN' );
        console.log('ok');
        const { rows: deleteWishlist} = await pg.query(deletewishlist,[idListing]);
        return {"status": "success", "message": "Listing removed from wishlist", "data": deleteWishlist[0]};
    }catch(error){
        console.log(error.message);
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
        default:
            reply.status(500).send({
            "status": "error", 
            "message":"Internal Server Error", 
            "code": 500});
        }
    }    
}

async function getWishlist(request, reply) {
    const { pg } = request.server;
    const selectUserwishlist = `
        WITH photo_CTE AS (

        SELECT listing_id , JSON_AGG(JSON_BUILD_OBJECT('photoId', id, 'path' , path, 'position', position) ORDER BY id) AS photos
        FROM photos
        GROUP BY listing_id
        )
    
        SELECT l.id , title, description, price, state, l.created_at AS "createdAt", 
        ST_X(location) AS longitude, ST_Y(location) AS  latitude, 
        lc.categorie_id AS "categoryId" , c.name AS "categoryName" , p.photos AS photos
        FROM listings AS l
        INNER JOIN listing_categories AS lc ON l.id = lc.listing_id
        INNER JOIN categories AS c ON lc.categorie_id = c.id
        INNER JOIN wishlists AS w ON w.listing_id = l.id
        LEFT JOIN photo_CTE p ON l.id = p.listing_id
        WHERE l.user_id = $1 AND l.state != 'cancelled' AND l.state != 'sold';
    `;
    try{
        await request.jwtVerify();
        const { id: userId } = request.user;
        const { rows: wishlist} = await pg.query(selectUserwishlist,[userId]);
        return {"status": "success", "data": wishlist};
    }catch(error)
    {
        switch (error.code){
            case "FST_JWT_NO_AUTHORIZATION_IN_COOKIE":
            case "FST_JWT_AUTHORIZATION_TOKEN_INVALID":
                reply.code(401).send({
                "status":"error",
                "message": "Unauthorized: Invalid or expired token",
                "code" : 401});
            break;
            default:
                reply.code(500).send({
                    "status":"error", 
                    "message":"Internal server error", 
                    "code":"500"});  
        }

    }
}

export default {addToWishList, removeFromWishlist, getWishlist};
