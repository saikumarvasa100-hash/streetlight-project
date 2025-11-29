const express = require("express");
const app = express();
app.use(express.json());
app.get("/api/nodes",(req,res)=> res.json([{id:1,name:"Lamp 1",status:"OFF"}]));
app.listen(3000,()=>console.log("backend running on 3000"));
