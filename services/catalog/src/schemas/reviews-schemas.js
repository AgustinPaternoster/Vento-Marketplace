const errorResponseSchema = {
    type: 'object',
    required: ['status', 'message', 'code'],
    properties: {
        status : {type : 'string', const : 'error'},
        message: {type: 'string'},
        code: {type: 'integer'}
    }
};


const createReviewsSchema = {
    schema : {
        body: {
            type: 'object',
            required :['listingId', 'stars', 'review'],
            properties: {
                listingId : {type: 'string' , format: 'uuid'},
                stars: {type: 'integer', minimum: 1, maximum: 5},
                review: {type: 'string', maxLength: 700}
            }
        }
        ,
        respose: {
            200: {
                type: 'object',
                requerid: ['status', 'data', 'message'],
                properties:{
                    status: {type: 'string', const: 'success'},
                    message: {type: 'string'},
                    data: {
                        type: 'object',
                        properties: {
                            listingId: {type: 'string' , format: 'uuid'},
                            buyerId: {type: 'string' , format: 'uuid'},
                            stars: {type: 'integer'},
                            review: {type: 'string'},
                            createdAt: { type: 'string', format: 'date-time' }                        
                        }
                    }
                }
            },
            400: errorResponseSchema,
            401: errorResponseSchema,
            403: errorResponseSchema,
            404: errorResponseSchema,
            500: errorResponseSchema
        }
    }
};

const getOwnReviewsSchema = {
    schema : {

    }
}
export { createReviewsSchema, getOwnReviewsSchema };