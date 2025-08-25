const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.ejs");
const Listing = require("../Models/listing.js");
const { isLoggedIn, isOwner, validateListing, isBuyer, isSeller, isSellerOfProduct } = require("../middleWare.js");
const listingController = require("../Controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const Order = require("../Models/order.js");
const upload = multer({ storage });



router
  .route("/")
  //Index Route
  .get(wrapAsync(listingController.index))
  //Create route
  .post(isSeller,isLoggedIn,upload.single('listing[image]'),validateListing, wrapAsync(listingController.createKurtis));


router.get("/sold",isLoggedIn,isSeller, wrapAsync(async (req, res, next) => {
  let user = req.user._id;

  let orders = await Order.find({}).populate({
    path: "items.product",
    populate: {
      path: "owner",
      model: "User"
    }
  });
  console.log(orders);

  let soldItems = [];

  for (let order of orders) {
    for (let item of order.items) {
      if (
        item.product &&
        item.product.owner &&
        item.product.owner._id.equals(user) 
      ) {
        soldItems.push({
          listing: item.product,
          title: item.title,
          price: item.price,
          image: item.image,
          quantity: item.quantity,
          size: item.size,
          orderDate: order.createdAt,
          status: order.status,
          id: order._id,
        });
      }
    }
  }
  res.render("./listings/sold.ejs", { soldItems });
}));

router.get("/sold/:id/edit",wrapAsync(async(req,res) =>{
let { id } = req.params;
console.log(id);
let orderStatusEdit =  await Order.findById(id).populate("user").populate({path:"items"});
res.render("./listings/statusEdit.ejs",{orderStatusEdit})
}));

router.put("/sold/:id",isLoggedIn,isSeller,isSellerOfProduct, wrapAsync(async(req,res)=>{
let {id}= req.params;
console.log(req.body);
console.log(req.params);
const { status: updatedstatus } = req.body.order;
console.log(req.body);
let updateOrderStatus = await Order.findByIdAndUpdate(id,{
  status:updatedstatus,
},{new:true});
if(!updateOrderStatus){
  req.flash("error","Cannot update the status");
  res.redirect("/listings/sold");
}
  req.flash("success", "Order status updated successfully!");
  res.redirect("/listings/sold");
}));

  //New Route
router.get("/new", isSeller,isLoggedIn, listingController.renderNewForm);

router.get("/contact",(req,res)=>{
  res.render("./listings/contact.ejs");
});
router.get("/about",(req,res)=>{
  res.render("./listings/about.ejs");
});



router.route("/:id")
//Show Route
.get( wrapAsync(listingController.showListing))
//update route
.put(
  isSeller,
  isLoggedIn,
  isOwner,
  
  upload.single('listing[image]'),
  validateListing,
  wrapAsync(listingController.updateKurtis)
)
//Delete route
.delete(
  isSeller,
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyKurtis)
);


//edit route
router.get(
  "/:id/edit",
  isSeller,
  isLoggedIn,

  isOwner,
  wrapAsync(listingController.renderEditForm)
);





module.exports = router;
