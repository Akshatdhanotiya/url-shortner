const express = require('express');
const connectToMongoDB = require("./connect"); 
const urlRoute = require('./routes/url');
const URL = require('./models/url');
const app = express();
const port = 4000;
app.use(express.json());
connectToMongoDB("mongodb://localhost:27017/short-url").
then(()=> console.log("mongodb connected")).
catch((err) => {
        console.error("MongoDB connection failed:", err.message);
    });

app.use("/url", urlRoute); 

app.get('/:shortid',async(req,res)=>{
    const shortid = req.params.shortId;
     const entry = await URL.findOneAndUpdate({
        shortid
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