const { z } = require('zod');

const createAuthorSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Name is required' }).min(1),
    bio: z.string().optional()
  })
});

const updateAuthorSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    bio: z.string().optional()
  })
});

module.exports = {
  createAuthorSchema,
  updateAuthorSchema
};
