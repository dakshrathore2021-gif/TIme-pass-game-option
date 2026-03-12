const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public")); // serves your frontend

let votes = { A: 0, B: 0, C: 0 };
let time = 30;

// Timer
setInterval(() => {
  time--;
  io.emit("timer", time);

  if (time <= 0) {
    const min = Math.min(votes.A, votes.B, votes.C);
    const winner = Object.keys(votes).find((key) => votes[key] === min);
    io.emit("result", { winner, votes });
    votes = { A: 0, B: 0, C: 0 };
    time = 30;
  }
}, 1000);

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  socket.on("vote", (option) => {
    votes[option]++;
    console.log("Vote received:", option, votes);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

const socket = io();
function selectOption(option) {
    socket.emit("vote", option);
}
socket.on("timer", time => { document.getElementById("time").innerText = time; });
socket.on("result", data => { alert("Winner: " + data.winner); });