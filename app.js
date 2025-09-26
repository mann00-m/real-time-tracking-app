const express =require("express")
const app=express()
const http=require("http")
const socketio = require("socket.io");
const server=http.createServer(app);
const io=socketio(server)
const path=require("path");

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));


app.set("view engine", "ejs"); // set EJS as the template engine
app.set("views", __dirname + "/views"); 

io.on("connection",function(socket){
  socket.on("send-location",(data)=>{
    io.emit("receive-location",{id:socket.id,...data})
  })
  console.log("connected")
})




app.get('/',(req,res)=>{
  res.render("index")
})


server.listen(3000);