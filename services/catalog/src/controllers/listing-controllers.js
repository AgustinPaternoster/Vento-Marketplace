
async function getListings(request, reply) {  
  try{
    return{
    "status": "success",
    "data": "no implemtdado"
    }
  }catch(error){
    console.log(error.message);
    reply.status(500).send({"status": "error", "message": "Internal Server Error", "code": 500});
  }
}


async function createListing(request, reply) {
const { pg } = request.server;
const insertListing = `
INSERT INTO listings (user_id,title,description, price,location)
VALUES
($1,$2,$3,$4,ST_SetSRID(ST_Point($5, $6), 4326))
RETURNING *;
`;
const insertCategory  = `
INSERT INTO listing_categories(listing_id, categorie_id)
VALUES
($1,$2);
`;
try{
  await request.jwtVerify();
  try{
    const {id , email } = request.user;
    const { title , description, price, latitude, longitude, idCategory } = request.body;
    const { rows } = await pg.query(insertListing,[id, title, description, price, longitude, latitude]);
    await pg.query(insertCategory,[rows[0].id, idCategory]);
    return{"status": "success", "data": rows};
  }catch(error){
    throw new Error(`Insert failed: ${error.message}`);
  }
}catch(connerror){
    if(connerror.message.includes("Insert failed:"))
    {
      console.log(connerror.message);
      reply.code(500).send({
        "status":"error", 
        "message":"Internal server error", 
        "code":"500"});      
    }  
    else
    {
      console.log(connerror.message);
      reply.code(401).send({
          "status":"error",
          "message": "Unauthorized: Invalid or expired token",
          "code" : 401});
    }
}
}
export default {createListing, getListings};