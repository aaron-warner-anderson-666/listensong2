const express = require("express")
const http = require("http")
const { Server } = require("socket.io")

const app = express()
const server = http.createServer(app)

const io = new Server(server,{
  cors:{origin:"*"}
})

app.use(express.static(__dirname))

io.on("connection",(socket)=>{

socket.on("join",(room)=>{
socket.join(room)
})

socket.on("play",(room,time)=>{
socket.to(room).emit("play",time)
})

socket.on("pause",(room)=>{
socket.to(room).emit("pause")
})

socket.on("video",(room,id)=>{
socket.to(room).emit("video",id)
})

})

server.listen(3000,()=>{
console.log("running on 3000")
})