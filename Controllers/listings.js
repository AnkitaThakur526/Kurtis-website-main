const { isLoggedIn } = require("../middleWare");
const Listing = require("../Models/listing");
module.exports.index = async (req, res, next) => {
  if (req.isAuthenticated() && req.user._id) {
    const userId = req.user._id;
    // console.log(userId);
    const userListing = await Listing.find({ owner: userId });
    res.render("./listings/index.ejs", { userListing, allListings: null });
  } else {
    const allListings = await Listing.find({});
    res.render("./listings/index.ejs", { allListings, userListing: null });
  }
};


module.exports.renderNewForm = (req, res) => {
  console.log(req.body.listing);
  res.render("./listings/new.ejs");
};

module.exports.showListing = async (req, res, next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "review", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Kurti you trying to access does not exists!");
    res.redirect("/listings");
  }
  console.log(listing);
  res.render("./listings/show.ejs", { listing });
};
module.exports.createKurtis = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  let listing = req.body.listing;
  console.log(url,"...",filename)
  const newListing = new Listing(listing);
  console.log(req.user);
  newListing.owner = req.user._id;
  newListing.image={url,filename};
  await newListing.save();
  req.flash("success", "New Kurti is added!");
  console.log(listing);
  res.redirect("/listings");
};
module.exports.renderEditForm = async (req, res, next) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Kurti you trying to access does not exists!");
    res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_250");
  res.render("listings/edit.ejs", { listing , originalImageUrl });
};

module.exports.updateKurtis = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if(typeof req.file != "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image=({url,filename});
    await listing.save();
  }

  req.flash("success", "Kurti is Updated!");
  res.redirect(`/listings/${id}`);
};
module.exports.destroyKurtis = async (req, res, next) => {
  let { id } = req.params;
  let deleteListing = await Listing.findByIdAndDelete(id);
  console.log(deleteListing);
  req.flash("success", "Kurti is Deleted!");
  res.redirect("/listings");
};
