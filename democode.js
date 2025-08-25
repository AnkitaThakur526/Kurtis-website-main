// app.get("/testListing",async (req,res) =>{
//     let sampleListing = new Listing({
//         title:"My new property",
//         description:"Demo creation of property",
//         price:500
//     });
//     await sampleListing.save();
//     console.log("sample saved");
//     res.send("Successful testing");
// });

//Index Route
app.get(
    "/listings",
    wrapAsync(async (req, res, next) => {
      const allListings = await Listing.find({});
      res.render("./listings/index.ejs", { allListings });
    })
  );
  
  //New Route
  app.get("/listings/new", (req, res) => {
    res.render("./listings/new.ejs");
  });
  
  //Show Route
  app.get(
    "/listings/:id",
    wrapAsync(async (req, res, next) => {
      let { id } = req.params;
      const listing = await Listing.findById(id).populate("review");
      res.render("./listings/show.ejs", { listing });
    })
  );
  
  //Create route
  app.post(
    "/listings",
    validateListing,
    wrapAsync(async (req, res, next) => {
      //First Way to fetch
      // let (title,description , image,price) =req.body;
      // let listing = req.body.listing;
      //schema validation 1 way
      // if(!req.body.listing) {
      //   throw new ExpressError("Send a valid Data", 400);
      // }
      //second way to schema validation using joi
      const newListing = new Listing(req.body.listing);
      //schema validation 1 way
      // if(!req.body.listing.title) {
      //   throw new ExpressError("Title is required", 400);
      // }
      await newListing.save();
      // console.log(listing);
      res.redirect("/listings");
    })
  );
  
  //Edit Route
  app.get(
    "/listings/:id/edit",
    wrapAsync(async (req, res, next) => {
      let { id } = req.params;
      const listing = await Listing.findById(id);
      res.render("./listings/edit.ejs", { listing });
    })
  );
  //update route
  app.put(
    "/listings/:id", validateListing,
    wrapAsync(async (req, res, next) => {
      let { id } = req.params;
      await Listing.findByIdAndUpdate(id, { ...req.body.listing });
      res.redirect(`/listings/${id}`);
    })
  );
  
  //Delete route
  app.delete(
    "/listings/:id",
    wrapAsync(async (req, res, next) => {
      let { id } = req.params;
      let deleteListing = await Listing.findByIdAndDelete(id);
      console.log(deleteListing);
      res.redirect("/listings");
    })
  );
  

  // <% if(currUser && listing.owner._id.equals(currUser._id)) {%>\

  //   <% } %>

//create route

     //First Way to fetch
      // let (title,description , image,price) =req.body;
      // let listing = req.body.listing;
      //schema validation 1 way
      // if(!req.body.listing) {
      //   throw new ExpressError("Send a valid Data", 400);
      // }
      //second way to schema validation using joi
       //schema validation 1 way
    // if(!req.body.listing.title) {
    //   throw new ExpressError("Title is required", 400);
    // }

    //new route
// router.get("/", wrapAsync(listingController.index));




//show route
// router.get("/:id", wrapAsync(listingController.showListing));


// router.post("/", validateListing, wrapAsync(listingController.createKurtis));

//Edit Route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

//update route
// router.put(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync(listingController.updateKurtis)
// );

//Delete route
// router.delete(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(listingController.destroyKurtis)
// );

// //Index Route
//   router.get("/",wrapAsync(listingController.index))
//Create route
  // router.post("/",validateListing, wrapAsync(listingController.createKurtis));


    // size style starts
    //           <div class="size-selector">
    //             <div class="form-check">
    //               <input type="radio" name="size" id="sizeXS">
    //               <label for="sizeXS">XS</label>
    //             </div>
    //             <div class="form-check">
    //               <input type="radio" name="size" id="sizeS">
    //               <label for="sizeS">S</label>
    //             </div>
    //             <div class="form-check">
    //               <input type="radio" name="size" id="sizeM">
    //               <label for="sizeM">M</label>
    //             </div>
    //             <div class="form-check">
    //               <input type="radio" name="size" id="sizeL">
    //               <label for="sizeL">L</label>
    //             </div>
    //             <div class="form-check">
    //               <input type="radio" name="size" id="sizeXL">
    //               <label for="sizeXL">XL</label>
    //             </div>
    //             <div class="form-check">
    //               <input type="radio" name="size" id="sizeXXL">
    //               <label for="sizeXXL">XXL</label>
    //             </div>
    //           </div>

    //           <!-- Size style ends -->
    //         </div>

    /* Size stya */

// .list-card{
//     border: none !important;
//     margin: 0 0 2rem 0rem !important;
// }
// .size-selector {
//   display: flex;
//   /* gap: 15px; */
//   /* justify-content: fle; */
//   margin: 20px 0;
// }

// .size-selector .form-check {
//   position: relative;
// }

// .size-selector input[type="radio"] {
//   display: none;
// }

// .size-selector label {
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   width: 40px;
//   height: 40px;
//   border-radius: 50%;
//   background-color: #fff;
//   box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
//   font-weight: bold;
//   font-size: 15px;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   border: 2px solid transparent;
// }

// .size-selector input[type="radio"]:checked + label {
//   border: 2px solid black;
//   background-color: #f3f3f3;
// }


// show ejs review code

  // <div class="col-8  mb-3">
  //     <% if(currUser) {%>
  //       <h4 class="offset-8">Leave a review</h4>
  //       <form action="/listings/<%= listing.id %>/reviews" method="POST" class="offset-7 needs-validation" novalidate>
  //         <div class="mb-3 mt-3">
  //           <label for="rating" class="form-label">Rating</label>
  //           <!-- <input type="range" min="1" max="5" name="review[rating]" id="rating" class="form-range"> -->
  //           <fieldset class="starability-slot">
  //             <!-- <legend>First rating:</legend> -->
  //             <input type="radio" id="no-rate" class="input-no-rate" name="review[rating]" value="1" checked aria-label="No rating." />
  //             <input type="radio" id="first-rate1" name="review[rating]" value="1" />
  //             <label for="first-rate1" title="Terrible">1 star</label>
  //             <input type="radio" id="first-rate2" name="review[rating]" value="2" />
  //             <label for="first-rate2" title="Not good">2 stars</label>
  //             <input type="radio" id="first-rate3" name="review[rating]" value="3" />
  //             <label for="first-rate3" title="Average">3 stars</label>
  //             <input type="radio" id="first-rate4" name="review[rating]" value="4" />
  //             <label for="first-rate4" title="Very good">4 stars</label>
  //             <input type="radio" id="first-rate5" name="review[rating]" value="5" />
  //             <label for="first-rate5" title="Amazing">5 stars</label>
  //           </fieldset>
  //         </div>
  //         <div class="mb-3 mt-3">
  //           <label for="comment" class="form-label">Comment</label>
  //           <textarea name="review[comment]" id="comment" cols="30" rows="5" class="form-control" required></textarea>
  //           <div class="valid-feedback">Title Looks Good! :)</div>
  //           <div class="invalid-feedback">Please add some comments for reviews:(</div>
  //         </div>
  //         <button class="btn btn-outline-dark offset-4">Submit</button>
  //       </form>
  //       <% } %>
  //   </div>
