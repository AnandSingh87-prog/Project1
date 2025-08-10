const mongoose=require("mongoose");
const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const Listing= require("../models/listing.js"); 
const{isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const multer=require("multer");
const listingController=require("../controllers/listings.js")
const {storage}=require("../cloudCinfig.js");
const upload = multer({ storage});  
//index route
router.route("/").get(wrapAsync(listingController.index)).post(isLoggedIn,upload.single("listing[image]"),validateListing,
    wrapAsync(listingController.createlisting)
);
//new route
router.get("/new",isLoggedIn, listingController.renderNewForm);
//show route 

router.route("/:id").get(wrapAsync(listingController.showListing)).put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,
wrapAsync(listingController.updateListing)
)
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));
//edit route
router.get("/:id/edit", isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));
module.exports=router