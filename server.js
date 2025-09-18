import express from 'express'
import mongoose from 'mongoose'
import { urlShort, getOriginalUrl } from "./Controllers/url.js";


const app = express();
const port = 3001;

app.use(express.urlencoded({extended:true}))

mongoose
  .connect(
    "mongodb+srv://22btrcl023_db_user:lZwwuEMBROi3WOug@cluster0.zow9w7r.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
    {
      dbName: "urlShortener",
    }
  )
  .then(() => console.log("Mongodb Connected"))
  .catch((error) => console.log(error));


  app.get('/',(req,res)=>{
    res.render("server.ejs",{shortUrl:null})
  })

 
  app.post("/shorten", urlShort);

  
  app.get("/:shortCode", getOriginalUrl);


app.listen(port,()=>console.log(`Server is running on port ${port}`))