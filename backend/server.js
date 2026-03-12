const express = require("express");
const cors = require("cors");

require("./db");

const destinationRoutes = require("./routes/destinations");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/destinations", destinationRoutes);


app.get("/", (req, res) => {

  res.send("Destinex API Running");

});


const PORT = 5000;

app.listen(PORT, () => {

  console.log("Destinex server running on port " + PORT);

});