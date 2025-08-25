// const express = require("express");
// const { route } = require("./listing");
// const router = express.Router();
// const User = require("../Models/users.js");
// const wrapAsync = require("../utils/wrapAsync.ejs");
// const passport = require("passport");
// const { saveRedirectUrl } = require("../middleWare.js");
// const buyerUserController = require("../Controllers/buyerUser.js");

// router.get("/signup", buyerUserController.renderSignUpForm);

// router.post("/signup", buyerUserController.signup);

// router.get("/login",buyerUserController.renderLoginForm);


// router.post("/login",saveRedirectUrl,
//     passport.authenticate("local", {
//       failureRedirect: "/login",
//       failureFlash: true,
//     }), buyerUserController.login);

// router.get("/buyer-logout", buyerUserController.logout);

// module.exports = router;