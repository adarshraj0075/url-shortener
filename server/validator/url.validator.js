const {z} = require("zod")

const createShortUrlSchema=z.object({
  longUrl:z.string().trim().url(),
  customUrl:z.string().min(3).max(20).optional()  
})

const updateUrlBodySchema=z.object({
  newLongUrl:z.string().trim().url(),
})

const updateUrlParamsSchem=z.object({
  shortId:z.string().min(2).max(20)
})

module.exports = {
    createShortUrlSchema,
    updateUrlBodySchema,
    updateUrlParamsSchem
};