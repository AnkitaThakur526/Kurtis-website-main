const Listing = require("../Models/listing");
const Review = require("../Models/review");
module.exports.addReview = async (req, res, next) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.review.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "New review is added!");
    
    // Redirect based on role
    if (req.user.role === "buyer") {
        res.redirect(`/kurtis/${listing._id}`);
    } else {
        res.redirect(`/listings/${listing._id}`);
    }
};

module.exports.destoyReview = async (req, res, next) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review is deleted!");
    
    // Redirect based on role
    if (req.user.role === "buyer") {
        res.redirect(`/kurtis/${id}`);
    } else {
        res.redirect(`/listings/${id}`);
    }
};
