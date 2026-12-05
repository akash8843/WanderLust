
const User = require("../models/user");

// Render Signup Form
module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

// Signup Controller
module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;

    const newUser = new User({ email, username });

    const registerUser = await User.register(newUser, password);

    console.log(registerUser);

    req.login(registerUser, (err) => {
      if (err) {
        return next(err);
      }

      req.flash("success", "welcome to wanderlust");
      res.redirect("/listings");
    });

  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

// Render Login Form
module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

// Login Controller
module.exports.login = async (req, res) => {
  req.flash("success", "welcome back to wanderlust!");

  let redirectUrl = res.locals.redirectUrl || "/listings";

  // Clear saved redirect URL after login
  delete req.session.redirectUrl;

  res.redirect(redirectUrl);
};

// Logout Controller
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "You are logged out!");

    res.redirect("/listings");
  });
};
