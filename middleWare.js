const Listing = require("./Models/listing.js");
const Reviews = require("./Models/review.js");
const ExpressError = require("./utils/ExpresErrors.js");
const { listingSchema, reviewSchema , orderSchema } = require("./schema.js");
const Order = require("./Models/order.js");


module.exports.isLoggedIn = (req, res, next) => {
  // console.log(req.path,"..",req.originalUrl);
  if (!req.isAuthenticated()) {
    //redirect url save
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in.");
    return res.redirect("/login");
  }
  next();
};

module.exports.isSeller = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === "seller") {
    return next();
  }
  req.flash("error", "Access denied. Seller account required.");
  res.redirect("/login");
};

module.exports.isBuyer = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === "buyer") {
    return next();
  }
  req.flash("error", "Access denied. Buyer account required.");
  res.redirect("/login");
};



module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the owner");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMessage = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(400, errMessage);
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMessage = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(400, errMessage);
  } else {
    next();
  }
};

module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Reviews.findById(reviewId);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the author of this review");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

module.exports.isSellerOfProduct = async (req, res, next)=> {
  const order = await Order.findById(req.params.id).populate("items.product");
  const sellerId = req.user._id;

  const ownsItem = order.items.some(item => item.product.owner.equals(sellerId));
  if (!ownsItem) {
    req.flash("error", "You are not authorized to update this order.");
    return res.redirect("/listings/sold");
  }
  next();
}

