const express = require("express");
const router = express.Router();
const Listing = require("../Models/listing");
const Cart = require("../Models/cart");
const { isLoggedIn, isBuyer } = require("../middleWare");
const flash = require("connect-flash");
const wrapAsync = require("../utils/wrapAsync.ejs");
const cart = require("../Models/cart");
const rateLimit = require("express-rate-limit");
const Order = require("../Models/order.js");

const addToCartLimiter = rateLimit({
  windowMs: 10 * 1000, // 10 seconds
  max: 3, // Max 3 requests per 10 sec per user
  message: "Too many add-to-cart attempts. Please wait a moment.",
});

router.get(
  "/",
  isLoggedIn,
  isBuyer,
  addToCartLimiter,
  wrapAsync(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "item.product"
    );

    res.render("./userListing/cart.ejs", { cart });
  })
);

router.post(
  "/add/:id",
  isLoggedIn,
  isBuyer,
  wrapAsync(async (req, res) => {
    let productId = req.params.id;
    let selectedSize = req.body.size;
    let userId = req.user._id;

    // ✅ Check if size is missing
    if (!selectedSize) {
      req.flash("error", "Please select a size.");
      return res.redirect(`/kurtis/${productId}`); // 👈 Redirect to that specific kurti's detail page
    }

    // ✅ Optional: Validate allowed sizes
    const Joi = require("joi");
    const addToCartSchema = Joi.object({
      size: Joi.string().valid("XS", "S", "M", "L", "XL").required(),
    });

    const { error } = addToCartSchema.validate(req.body);
    if (error) {
      req.flash("error", "Invalid size selected.");
      return res.redirect(`/kurtis/${productId}`);
    }

    // const selectedSize = req.body.size;
    const desireQuantity = 1;

    const listing = await Listing.findById(productId);
    if (!listing) {
      req.flash("error", "Product not found");
      return res.redirect("/kurtis");
    }

    if (listing.stock < desireQuantity) {
      req.flash("error", "Out of stock :(");
      return res.redirect("/kurtis");
    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        item: [
          {
            product: productId,
            quantity: 1,
            size: selectedSize,
            title: listing.title,
            price: listing.price,
            image: listing.image,
          },
        ],
      });
    } else {
      const existingItemIndex = cart.item.findIndex(
        (i) => i.product.equals(productId) && i.size === selectedSize
      );
      if (existingItemIndex > -1) {
        const currentQuantity = cart.item[existingItemIndex].quantity;

        if (listing.stock <= currentQuantity) {
          req.flash("error", "Not enough stock to add more.");
          return res.redirect("/cart");
        }

        cart.item[existingItemIndex].quantity += 1;
      } else {
        cart.item.push({
          product: productId,
          quantity: 1,
          size: selectedSize,
          title: listing.title,
          price: listing.price,
          image: listing.image,
        });
      }
    }

    cart.updatedAt = new Date();
    await cart.save();

    req.flash("success", "Product added to cart.");
    res.redirect("/cart");
  })
);
router.post(
  "/remove/:itemId",
  isLoggedIn,
  isBuyer,
  wrapAsync(async (req, res) => {
    const itemId = req.params.itemId;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      req.flash("error", "Cart not found.");
      return res.redirect("/cart");
    }

    const item = cart.item.id(itemId); // This safely fetches the subdocument
    if (!item) {
      req.flash("error", "Item not found or already removed.");
      return res.redirect("/cart");
    }

    cart.item.pull(itemId); // Securely removes that exact item by _id
    await cart.save();

    req.flash("success", "Item removed from cart.");
    res.redirect("/cart");
  })
);

router.post(
  "/checkout",
  isLoggedIn,
  isBuyer,
  wrapAsync(async (req, res) => {
    const userId = req.user._id;

    const cart = await Cart.findOne({ user: userId });

    if (!cart || cart.item.length === 0) {
      req.flash("error", "Your cart is empty or not found.");
      return res.redirect("/cart");
    }

    // Check stock for each item
    for (const item of cart.item) {
      const listing = await Listing.findById(item.product);

      if (!listing) {
        req.flash("error", `Product not found for item in cart.`);
        return res.redirect("/cart");
      }

      if (listing.stock < item.quantity) {
        req.flash("error", `Insufficient stock for "${listing.title}".`);
        return res.redirect("/cart");
      }
    }

    // Deduct stock
    for (const item of cart.item) {
      const listing = await Listing.findById(item.product);
      listing.stock -= item.quantity;
      await listing.save();
    }

    // Calculate total
    const totalAmount = cart.item.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Create new order
    const order = new Order({
      user: userId,
      items: cart.item,
      totalAmount,
    });

    await order.save();

    // Clear cart
    await Cart.findOneAndDelete({ user: userId });

    req.flash("success", "Thank you for shopping. Your order has been placed!");
    res.redirect("./userListing/orders.ejs"); // optional: redirect to order summary
  })
);

router.get(
  "/orders",
  isLoggedIn,
  isBuyer,
  wrapAsync(async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.render("./userListing/order", { orders });
  })
);
router.get(
  "/orders/:id/details",
  isLoggedIn,
  isBuyer,
  wrapAsync(async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.flash("Error", "Order not found;");
    }
    const statusSteps = [
      "Processed",
      "Shipped",
      "Out For delivery",
      "Delivered",
    ];
    console.log(order.status);
    console.log(order);
    const currentStepIndex = statusSteps.indexOf(order.status);
    res.render("./userListing/orderDetails.ejs", {
      order,
      statusSteps,
      currentStepIndex,
    });
  })
);

module.exports = router;
