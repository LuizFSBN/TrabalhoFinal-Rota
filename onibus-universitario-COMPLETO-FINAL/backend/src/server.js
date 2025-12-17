require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
 .then(()=>console.log("Mongo conectado"))
 .catch(err=>console.log(err));

app.use("/auth", require("./routes/authRoutes"));
app.use("/buses", require("./routes/busRoutes"));

app.get("/", (req,res)=>res.send("API Ônibus Universitário"));

app.listen(process.env.PORT, () =>
 console.log("Servidor rodando na porta", process.env.PORT)
);
