const express = require("express");
const router = express.Router();

const Reviewer = require("../models/Reviewer");

// add reviewer page
router.get("/add",(req,res)=>{
res.render("reviewers/add");
});

// save reviewer
router.post("/add",async(req,res)=>{

const {name,email,expertise,publications,experience}=req.body;

const reviewer=new Reviewer({
name,
email,
expertise,
publications,
experience
});

await reviewer.save();

res.redirect("/reviewers");

});

// list reviewers
router.get("/",async(req,res)=>{

const reviewers=await Reviewer.find();

res.render("reviewers/list",{reviewers});

});

module.exports=router;