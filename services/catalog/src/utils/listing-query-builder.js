

export function buildSearchQuery(query)
{
    const sqlBlocks = {};
    const sqlData = [];
    const state = {counter: 1};
    
    sqlBlocks.sqlbase = buildSqlBaseClause(query,state,sqlData);
    sqlBlocks.photos = 
        `CTE_photos AS (
        SELECT p.listing_id , JSON_AGG(JSON_BUILD_OBJECT('id', id, 'path', path, 'postition', position) ORDER BY position) AS photos
        FROM photos AS p
        GROUP BY p.listing_id)`;
    sqlBlocks.select =
        `SELECT l.id, l.user_id AS "userId", l.title, l.description, l.price as price, l.state,
        l.created_at AS "createdAt", ST_X(l.location) AS latitude, ST_Y(l.location) as logitude,
        f.name AS categoryName,p.photos
        FROM hierachy f`;
    sqlBlocks.count = 
        `SELECT COUNT(DISTINCT  l.id)
        FROM hierachy f \n`;
    sqlBlocks.joins = 
        `JOIN listing_categories AS lc ON lc.categorie_id = f.id
        JOIN listings AS l ON l.id = lc.listing_id\n`;
    sqlBlocks.photosJoins = `LEFT JOIN CTE_photos AS p ON p.listing_id = l.id`;
    sqlBlocks.where = buildWhereClause(query,state,sqlData);
    sqlBlocks.orderBy = buildOrderByClause(query);
    sqlBlocks.offset = buildOffsetClause(query,state,sqlData);
    sqlBlocks.userData = sqlData;
    return sqlBlocks;
}

function buildSqlBaseClause(query , state , sqlData)
{

    let categoryId = "WHERE ";
    if(Object.hasOwn(query,"categoryId"))
    {
          categoryId += "id = $" + state.counter ++;
          sqlData.push(query["categoryId"]);
    }
    else
        categoryId += "parent_id IS NULL";
    const sqlStatement = 
        `WITH RECURSIVE hierachy AS (
        SELECT id , name , parent_id
        FROM categories
        ${categoryId}

        UNION ALL

        SELECT c.id , c.name , c.parent_id
        FROM categories AS c
        JOIN hierachy AS h ON c.parent_id = h.id)
        `;
    return sqlStatement;
}

function buildWhereClause(query, state, sqlData){
    let parameters ="";
    let filter = " WHERE l.state = 'pending' ";
    const filterArr= [];
    const filterMap = { 
        get minPrice() {return  `price >= ${parameters}`;},
        get maxPrice() {return `price <= ${parameters}`;},
        get timeFilter() { return `created_at >= CURRENT_DATE - (INTERVAL '1 DAYS' * ${parameters} )`;}
    };
    const timeFilterMap = {
        "today" : 0,
        "lastWeek": 7,
        "lastMonth": 30
    };

    for (const value in filterMap)
    {
        if(Object.hasOwn(query,value))
        {
            parameters = "$"+ state.counter++;
            filterArr.push(filterMap[value]);
            if(value === "timeFilter")
                sqlData.push(timeFilterMap[query[value]]);
            else
                sqlData.push(query[value]);
        }
    }

    filterArr.forEach((value, index)=>
        {
            filter += " AND " + value;
        });
    return filter;
}

function buildOrderByClause(query)
{
    let orderBy = "ORDER BY ";
    const orderMap = {
        "price_low_to_high": "l.price ASC, l.created_at DESC, l.id DESC",
        "price_high_to_low": "l.price DESC, l.created_at DESC, l.id DESC",
        "newest":  "l.created_at DESC, l.id DESC",
        "default": "l.created_at DESC, l.id DESC"
    };
    
    if (Object.hasOwn(query, "orderBy") && Object.hasOwn(orderMap, query.orderBy)) {
        orderBy += orderMap[query.orderBy];
    } else {
        orderBy += orderMap.default;
    }

    return orderBy;
}

function buildOffsetClause(query, state, sqlData)
{
    let offset = "";
    const pages = 9;
    const parsedPage = Number.parseInt(query.page, 10);
    const page = Number.isInteger(parsedPage) && parsedPage >= 0 ? parsedPage : 0;

    offset = "$" + state.counter++;
    sqlData.push(page * pages);

    const sqlStatement =
        `LIMIT 9
        OFFSET ${offset}`;
    return sqlStatement;
}