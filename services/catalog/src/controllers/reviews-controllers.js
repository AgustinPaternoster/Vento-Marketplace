import { AppError } from "../utils/app-errors.js";

async function createReviews(request, reply) {
  const { pg } = request.server;
  const { listingId, stars, review} = request.body
  const getTransaction = `
    SELECT id , listing_id, buyer_id
    FROM transactions
    WHERE listing_id = $1
  `
  const insertReview = `
    INSERT INTO reviews (listing_id, trasaction_id, buyer_id, stars, review)
    VALUES
    ($1, $2, $3, $4, $5 )
    RETURNING listing_id AS "listingId", buyer_id AS "buyerId", stars,
    review, created_at AS "createdAt";
  `
  try{
    await request.jwtVerify();
    const { id: userId } = request.user;
    const { rows: transactions } = await pg.query(getTransaction, [listingId]);
    if(transactions.length === 0)
      throw new AppError(`${listingId} not founded in db`, 'NOT_FOUND');
    if(userId !== transactions[0].buyer_id)
      throw new AppError(`${userId} not allow`, 'FORBIDDEN' );
    const insertValues = [listingId,transactions[0].id,transactions[0].buyer_id, stars, review]
    const { rows: reviews} = await pg.query(insertReview,insertValues);
    return {"status": "success",  "message": "Review created successfully", "data": reviews};
  }catch(error){
    console.log(error.message);
    switch (error.code){
    case '23505':
            reply.code(400).send({
            "status": "error",
            "message": error.message,
            "code": 400
            });
    break;
    case "22P02":
    case "NOT_FOUND":
      reply.code(404).send({
        "status": "error",
        "message": "The requested listing does not have any associated transactions.",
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
        "message": "You do not have permission to create a review",
        "code" : 403});
      break;
    default:
      reply.status(500).send({
        "status": "error", 
        "message":"Internal Server Error", 
        "code": "500"});
    }
  } 
};

async function getOwnReviews(request, reply) {
    return {"status": "success"};

};

export default {createReviews, getOwnReviews};