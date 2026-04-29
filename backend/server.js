require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// ✅ Create server
const server = http.createServer(app);

// ✅ Socket setup
const io = new Server(server, {
  cors: { origin: "*" },
});

app.set("io", io);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});

// ✅ ROUTES (THIS IS WHERE ERROR WAS)
const authRoutes = require("./routes/authRoutes");
const requestRoutes = require("./routes/requestRoutes");

console.log("Auth Routes:", authRoutes);
console.log("Request Routes:", requestRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/request", requestRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/request", requestRoutes);

// ✅ Socket connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

// ✅ Start server
server.listen(5000, () => {
  console.log("Server running on port 5000");
});