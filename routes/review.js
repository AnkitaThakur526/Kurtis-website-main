const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.ejs");
const Reviews = require("../Models/review.js");
const Listing = require("../Models/listing.js");
const {
  validateReview,
  isLoggedIn,
  isReviewAuthor,
} = require("../middleWare.js");
const reviewController = require("../Controllers/review.js");

// reviews route
// post review route
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.addReview)
);
//delete review route
router.delete(  
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.destoyReview)
);

module.exports = router;
