const express = require('express')
const app = express()
const path = require('path')

app.use(express.static(path.join(__dirname, "public")));
// app.use(express.static(papth.join(__dirname,)))
const port = 3000

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/about",(rq,res)=>{
    res.sendFile(path.join(__dirname,'views','about.html'));
})

app.get('/contact-us',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','contact-us.html'));
})

app.get('/services',(req,res)=>{
    res.render('service.ejs');
})
app.get('/bookcall',(req,res)=>{
    res.render('bookcall.ejs');
})
app.listen(port,()=>{
    console.log(`Server is running at port ${port}`);
})
