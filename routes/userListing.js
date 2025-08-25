const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.ejs");
const Listing = require("../Models/listing.js");
const { isLoggedIn, isBuyer } = require("../middleWare.js");

router.get("/",wrapAsync(async (req, res, next) => {
  const sortOption = req.query.sort;
  let sortQuery = {};

  // Define sort logic
  if (sortOption === "price_asc") {
    sortQuery = { price: 1 };
  } else if (sortOption === "price_desc") {
    sortQuery = { price: -1 };
  } else if (sortOption === "latest") {
    sortQuery = { createdAt: -1 };
  }

  // Apply sorting if present
  const allListings = await Listing.find({}).sort(sortQuery);

  res.render("./userListing/userIndex.ejs", { allListings, sort: sortOption });
}));


router.get("/contact",(req,res)=>{
  res.render("./userListing/contact.ejs");
});
router.get("/about",(req,res)=>{
  res.render("./userListing/about.ejs");
});

router.get("/:id", wrapAsync(async (req, res, next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "review", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Kurti you trying to access does not exists!");
    res.redirect("/kurtis");
  }
   let averageRating = 0;
  const reviews = listing.review;
  if (reviews.length > 10) {
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    averageRating = (totalRating / reviews.length).toFixed(1); // one decimal point
  }

  console.log("Average Rating:", averageRating);
  console.log(listing);
  res.render("./userListing/userShow.ejs", { listing , averageRating});
}));
router.post("/checkout",(req,res)=>{
  res.send("checked out");
});

module.exports = router;