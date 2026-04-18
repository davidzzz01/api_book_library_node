const { z } = require('zod');

const createBookSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(1),
    author: z.string({ required_error: 'Author is required' }).min(1),
    description: z.string().optional(),
    year: z.number().int().positive().optional(),
    category_id: z.number().int().positive().optional(),
  })
});

const updateBookSchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    author: z.string().min(1).optional(),
    description: z.string().optional(),
    year: z.number().int().positive().optional(),
    category_id: z.number().int().positive().optional(),
  })
});

module.exports = {
  createBookSchema,
  updateBookSchema
};
