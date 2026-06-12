const express = require('express');
const connectToMongoDB = require("./connect");
const path = require('path'); 
const urlRoute = require('./routes/url');
const staticRoute = require('./routes/staticRouter');
const URL = require('./models/url');
const app = express();
const port = 4000;
app.use(express.json());
app.use(express.urlencoded({extended: false}));
connectToMongoDB("mongodb://localhost:27017/short-url").
then(()=> console.log("mongodb connected")).
catch((err) => {
        console.error("MongoDB connection failed:", err.message);
    });


app.set("view engine", "ejs");
app.set('views',path.resolve("./veiws"));

app.use("/url", urlRoute); 
app.use("/", staticRoute);

app.get('/:shortId',async(req,res)=>{
    const shortId = req.params.shortId;
     const entry = await URL.findOneAndUpdate({
        shortId
    },{
        $push:{
            veiwHistory: {
                timestamp:Date.now()
            },
        },
    });
    res.redirect(entry.redirectId);
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});