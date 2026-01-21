
async function getAllCategories(request, reply)
{
    const server = request.server;
    const sqlStatement = `
        SELECT categories.name 
        FROM categories 
        WHERE categories.parent_id IS NULL;
    `;
    try{
        const result = await server.pg.query(sqlStatement);
        return ({"status": "success", "data": result.rows});
    }catch(error){
        console.error(error.message);
        reply.status(500).send({"status": "error", "message": "Internal Server Error", "code": "500"});
    }   
}

export default {
    getAllCategories
};