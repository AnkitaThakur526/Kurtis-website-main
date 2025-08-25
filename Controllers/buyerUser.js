// const User = require("../Models/users");


// module.exports.renderSellerSignUpForm = (req,res)=>{
//     res.render("users/signup.ejs");
// };

// module.exports.Sellersignup = async (req, res) => {
//   try {
//     let { username, email, password } = req.body;
//     const newUser = new User({ email, username , role:"buyer" });
//     const registeredUser = await User.register(newUser, password);
//     console.log(registeredUser);
//     req.login(registeredUser, (err) => {
//       if (err) {
//         return next(err);
//       }
//       req.flash("success", "Welcome to kurtis :)");
//       res.redirect("/kurtis");
//     });
//   } catch (e) {
//     req.flash("error", e.message);
//     res.redirect("/signup");
//   }
// };

// module.exports.renderLoginForm = (req,res)=>{
//     res.render("users/login.ejs");
// };

// module.exports.login = async (req, res) => {
//     if (req.user.role !== "buyer") {
//       req.logout(function (err) {
//         if (err) return next(err);
//         req.flash("error", "Access denied. This login page is for buyer only.");
//         return res.redirect("/login");
//       });
//     } else {
//       req.flash("success", "Welcome to Kurtis! You are logged in as a buyer.");
//       const redirectUrl = res.locals.redirectUrl || "/kurtis";
//       res.redirect(redirectUrl);
//     }
//   };
//   module.exports.logout = (req, res, next) => {
//     req.logout((err) => {
//       if (err) {
//         next(err);
//       }
//       req.flash("success", "you are logged out!");
//       res.redirect("/kurtis");
//     });
//   };