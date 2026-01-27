const getCategoriesSchema = {
    schema :{
        response: {
            200:{
                type: 'object',
                properties: {
                    status: {type: 'string'},
                    data: {
                        type: 'array', 
                        items:{
                            type : 'object', 
                            required: ['name', 'count'],
                            properties: {
                                name: { type: 'string'},        
                                count:{ type: 'integer'}
                            }
                        } 
                    }
                }
            },
            500:{
                type: 'object',
                requeried: ['status', 'message', 'code'],
                properties : {
                    status : {type : 'string'},
                    message: {type: 'string'},
                    code: {type: 'integer'}
                }
            }
        }
    }
};

export {getCategoriesSchema};