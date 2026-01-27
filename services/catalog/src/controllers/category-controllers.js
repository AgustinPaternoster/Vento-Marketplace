
async function getAllCategories(request, reply)
{
    const server = request.server;
    const sqlStatement = `
    WITH RECURSIVE cat_CTE AS (
    SELECT id, name, id as base_category_id
    FROM categories
    WHERE parent_id IS NULL

    UNION ALL

    SELECT c.id, c.name, t.base_category_id
    FROM categories c
    JOIN cat_CTE t ON c.parent_id = t.id
    )
    SELECT (SELECT name FROM categories WHERE c.base_category_id = ID) AS name , COUNT(l.id) as count
    FROM cat_CTE c
    LEFT JOIN listing_categories l ON l.categorie_id = c.id
    GROUP BY (c.base_category_id)
    ORDER BY name;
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