const User = require("../Models/users");

module.exports.renderSignUpForm = (req, res) => {
  res.render("users/seller-signup.ejs");
};
module.exports.signup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username , role:"seller" });
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to kurtis :)");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.renderBuyerSignUpForm = (req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.Buyersignup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username , role:"buyer" });
    const registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to kurtis :)");
      res.redirect("/kurtis");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.login = async (req, res, next) => {
  try {
    if (!req.user) {
      req.flash("error", "Invalid login credentials.");
      return res.redirect("/login");
    }

    const role = req.user.role;
    
    // Redirect based on role
    if (role === "seller") {
      req.flash("success", "Welcome Seller! You are now logged in.");
      return res.redirect("/listings"); // seller dashboard
    } else if (role === "buyer") {
      
      req.flash("success", "Welcome Buyer! You are now logged in.");
      return res.redirect("/kurtis"); // buyer shopping page
    } else {
      // Unknown or unexpected role
      req.logout((err) => {
        if (err) return next(err);
        req.flash("error", "Unknown role detected. Access denied.");
        return res.redirect("/login");
      });
    }
  } catch (err) {
    next(err);
  }
};


module.exports.logout = (req, res, next) => {
  const userRole = req.user?.role || "buyer"; // default to 'buyer' if something goes wrong

  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "You are logged out!");

    if (userRole === "seller") {
      res.redirect("/listings");
    } else {
      res.redirect("/kurtis");
    }
  });
};

