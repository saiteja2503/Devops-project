const express = require("express");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("express-flash");
const methodOverride = require("method-override");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const paperRoutes = require("./routes/papers");
const reviewerRoutes = require("./routes/reviewers");

const app = express();

// database
connectDB();

// view engine
app.set("view engine", "ejs");


// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

// session
app.use(
session({
secret: process.env.SESSION_SECRET,
resave: false,
saveUninitialized: false,
store: MongoStore.create({
mongoUrl: process.env.MONGO_URI
})
})
);

app.use(flash());

// ROUTES
app.use("/", authRoutes);
app.use("/papers", paperRoutes);
app.use("/reviewers", reviewerRoutes);

// dashboard
app.get("/dashboard", (req,res)=>{

if(!req.session.user){
return res.redirect("/login");
}

res.render("dashboard/index",{user:req.session.user});

});

// home
app.get("/",(req,res)=>{
res.redirect("/login");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
console.log(`Server running on port ${PORT}`);
});