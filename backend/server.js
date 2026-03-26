const express = require("express");
const cors = require("cors");
const connectDB = require("./config");

require("dotenv").config(); 

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/users", require("./routes/Users"));

console.log("MONGO_URI:", process.env.MONGO_URI);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); 