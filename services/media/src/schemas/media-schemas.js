// Media schemas for request/response validation

export const getImageSchema = {
  params: {
    type: 'object',
    properties: {
      filename: { type: 'string' }
    },
    required: ['filename']
  }
};

export const uploadSchema = {
  response: {
    200: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        data: {
          type: 'object',
          properties: {
            files: {
              type: 'array',
              items: { type: 'string' }
            }
          }
        }
      }
    },
    400: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        message: { type: 'string' },
        code: { type: 'integer' }
      }
    },
    413: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        message: { type: 'string' },
        code: { type: 'integer' }
      }
    }
  }
};
