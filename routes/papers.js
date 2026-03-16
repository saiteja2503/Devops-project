const express = require("express");
const router = express.Router();

const Paper = require("../models/Paper");
const Reviewer = require("../models/Reviewer");
const upload = require("../middleware/upload");

// upload page
router.get("/upload",(req,res)=>{
res.render("papers/upload");
});

// upload paper
router.post("/upload",upload.single("pdf"),async(req,res)=>{

const {title,author,category,keywords,year}=req.body;

const paper=new Paper({
title,
author,
category,
keywords,
year,
pdf:req.file.filename
});

await paper.save();

res.redirect("/papers");

});

// list papers
router.get("/",async(req,res)=>{

const papers=await Paper.find();

res.render("papers/list",{papers});

});

// recommend reviewers
router.get("/:id/recommend",async(req,res)=>{

const paper=await Paper.findById(req.params.id);

const reviewers=await Reviewer.find();

let recommended=[];

reviewers.forEach(r=>{

let score=0;

if(paper.keywords && r.expertise){

if(paper.keywords.toLowerCase().includes(r.expertise.toLowerCase())){
score+=5;
}

}

score+=r.publications*0.1;
score+=r.experience*0.2;

recommended.push({
reviewer:r,
score:score
});

});

recommended.sort((a,b)=>b.score-a.score);

res.render("papers/recommend",{paper,recommended});

});

module.exports=router;