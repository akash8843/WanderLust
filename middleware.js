
const Review = require("./models/review.js");

// Authentication Middleware
module.exports.isLoggedIn = (req, res, next) => {
  console.log(req.user);

  if (!req.isAuthenticated()) {

    // Save only GET request URLs for redirect
    if (req.method === "GET") {
      req.session.redirectUrl = req.originalUrl;
    } else {
      req.session.redirectUrl = "/listings";
    }

    req.flash("error", "you must be logged in!");

    return res.redirect("/login");
  }

  next();
};

// Save Redirect URL Middleware
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }

  next();
};

// Review Author Authorization Middleware
module.exports.isReviewAutor = async (req, res, next) => {
  const { id, reviewId } = req.params;

  const reviewDoc = await Review.findById(reviewId);

  if (!reviewDoc) {
    req.flash("error", "Review not found!");
    return res.redirect(`/listings/${id}`);
  }

  if (!reviewDoc.author.equals(req.user._id)) {
    req.flash("error", "You are not the author of this review");
    return res.redirect(`/listings/${id}`);
  }

  next();
};
