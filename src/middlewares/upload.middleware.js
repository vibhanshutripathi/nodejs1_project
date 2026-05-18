const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    let folder = "uploads";

    const type = req.query.type;

    if (type === "category") {

      folder = "uploads/category";

    } else if (type === "subcategory") {

      folder = "uploads/subcategory";

    } else if (type === "innercategory") {

      folder = "uploads/innercategory";

    } else if (type === "product") {

      folder = "uploads/product";
    }

    if (file.mimetype.startsWith("image")) {

      folder += "/image";

    } else if (file.mimetype.startsWith("video")) {

      folder += "/video";
    }

    fs.mkdirSync(folder, { recursive: true });

    console.log("TYPE:", type);
    console.log("FOLDER:", folder);

    cb(null, folder);
  },

  filename: function (req, file, cb) {

    cb(null, "Nodejs_project-" + file.originalname);
  },
});

const uploadImage = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadVideo = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
});

module.exports = { uploadImage, uploadVideo };