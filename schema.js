const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing : Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        image: Joi.string().allow("",null),
        price: Joi.number().required().min(0),
        stock: Joi.number().min(0).required(),
        
    }).required(),
});
module.exports.reviewSchema = Joi.object({
    review : Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment : Joi.string().required(),
    }).required(),
});


const itemSchema = Joi.object({
  product: Joi.string().required(),
  title: Joi.string().required(),
  price: Joi.number().required(),
  image: Joi.object({
    url: Joi.string().uri().required(),
    filename: Joi.string().required(),
  }).required(),
  quantity: Joi.number().integer().min(1).default(1),
  size: Joi.string().required(),
});

module.exports.cartSchema = Joi.object({
  user: Joi.string().required(),
  item: Joi.array().items(itemSchema).min(1).required(),
  updatedAt: Joi.date().default(Date.now),
});

const orderItemJoiSchema = Joi.object({
  product: Joi.string().required(), // ObjectId as string
  title: Joi.string().required(),
  price: Joi.number().required().min(0),
  image: Joi.object({
    url: Joi.string().uri().required(),
    filename: Joi.string().required(),
  }).required(),
  quantity: Joi.number().integer().min(1).required(),
  size: Joi.string().valid("XS", "S", "M", "L", "XL", "XXL").required(), // adjust sizes as needed
});

module.exports.orderSchema = Joi.object({
  user: Joi.string().required(), // ObjectId as string
  items: Joi.array().items(orderItemJoiSchema).min(1).required(),
  totalAmount: Joi.number().required().min(0),
  status: Joi.string().valid("Processing", "Pending", "Shipped", "Out For delivery", "Delivered").optional(),
  createdAt: Joi.date().optional(),
});



