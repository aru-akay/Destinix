const express = require("express");
const router = express.Router();
const Destination = require("../models/Destination");

const multer = require("multer");

const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }

});

const upload = multer({ storage: storage });


router.get("/", async (req, res) => {

  const destinations = await Destination.find().sort({ createdAt: -1 });

  res.json(destinations);

});


router.post("/", upload.single("image"), async (req, res) => {

  const dest = new Destination({

    name: req.body.name,

    description: req.body.description,

    image: req.file.filename

  });

  await dest.save();

  res.json({ message: "Destination added" });

});


router.delete("/:id", async (req, res) => {

  await Destination.findByIdAndDelete(req.params.id);

  res.json({ message: "Destination deleted" });

});

module.exports = router;