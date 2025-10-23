
const express = require('express');
const mongoose=require("mongoose")
const Conatct=require("./models/contact")
const Contact = require("./models/contact")
const app=express()

const PORT = process.env.PORT || 5000;

app.use(express.static('public')); // Serve your frontend


app.get('/', (req, res) => {
  res.send('API working!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});




mongoose.connect("mongodb://localhost:27017/ContactInfo")
console.log('connected');

app.use(express.json());


app.get("/contacts",async(req,res)=>{
const contact=await Conatct.find()
 res.json(contact);
})


app.post("/contacts",async(req,res)=>{
  const contact=await Contact.create(req.body)
   res.status(201).json(contact);
})


app.put("/contacts/:id",async(req,res)=>{
  const newone=await Contact.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json(newone)
})

app.delete("/contacts/:id",async(req , res)=>{
  const deleteit=await Contact.findByIdAndDelete(req.params.id)
  res.json(deleteit)
})


// const mongoose=require("mongoose")
// const express=require("express")
// const Conatct=require("./models/contact")
// const Contact = require("./models/contact")

// const app=express()

// mongoose.connect("mongodb://localhost:27017/ContactInfo")
// console.log('connected');

// app.use(express.json());
// // app.get("/contacts",async(req,res)=>{
// // const contact=await Conatct.find()
// //  res.json(contact);
// // })


// // app.post("/contacts",async(req,res)=>{
// //   const contact=await Contact.create(req.body)
// //    res.status(201).json(contact);
// // })


// // app.put("/contacts/:id",async(req,res)=>{
// //   const newone=await Contact.findByIdAndUpdate(req.params.id,req.body,{new:true})
// //   res.json(newone)
// // })

// app.delete("/contacts/:id",async(req , res)=>{
//   const deleteit=await Contact.findByIdAndDelete(req.params.id)
//   res.json(deleteit)
// })
// app.listen(3000, () => {
//   console.log("🚀 Server is running at http://localhost:3000");
// });

// // const mongoose= require("mongoose")

// // async function run() {
// //   try{
// // const connection= await mongoose.connect("mongodb://localhost:27017/ContactInfo")
// //   console.log("connected")

// //   const first=await Contact.create({
// //     name:"sarah",
// //     number:"1234"
// //   })
// //   console.log('added'+first);

// //    const second=await Contact.find()
// //   console.log('all contacts'+second);
// //   }
  
// // catch(err){
// // console.log(err);

// // }
  
// // }

// // run()
// // const schme=new mongoose.Schema({
// //   name: String,
// //   number: String
// // })

// // const Contact=mongoose.model("contacts",schme)
