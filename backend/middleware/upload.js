const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "ethiopian-market/products",
    allowedFormats: ["jpg", "jpeg", "png"],
  },
});

module.exports = multer({ storage });
