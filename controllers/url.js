const shortid = require('shortid');
const URL = require('../models/url');
async function handleGenerateShortUrl(req, res) {
    const body = req.body;
    if(!body.url) return res.status(400).json({error : "Url is required"}); 
    const shortId = shortid();
    await URL.create({
        shortId : shortId,
        redirectId : body.url,
        veiwHistory: [] ,
    });
   return res.render("home",{id: shortId,});
    //return res.json({id : shortId});   //jab ui nhi render karna tha or postman se test karna tha jab ka y hai  
}

async function handleAnalysis(req,res){
    const shortId = req.params.shortId;
  const result = await URL.findOne({shortId});
  return res.json({
    totalclicks : result.veiwHistory.length,
    Analyist : result.veiwHistory,
  });
}

module.exports = {
    handleGenerateShortUrl,
    handleAnalysis,
};