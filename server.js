const express = require("express")
const http = require("http")
const { Server } = require("socket.io")

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static("public"))

let votes = { A:0, B:0, C:0 }
let time = 30

setInterval(() => {

    time--

    io.emit("timer", time)

    if(time <= 0){

        let min = Math.min(votes.A, votes.B, votes.C)

        let winner = Object.keys(votes).find(
            key => votes[key] === min
        )

        io.emit("result",{winner,votes})

        votes = {A:0,B:0,C:0}
        time = 30

    }

},1000)

io.on("connection",(socket)=>{

    socket.on("vote",(option)=>{
        votes[option]++
    })

})

server.listen(3000,()=>{
console.log("Server running on port 3000")
})