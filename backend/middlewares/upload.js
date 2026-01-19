import multer from "multer";

const storage = multer.memoryStorage(); 

const fileFilter = (req, file, cb) => {
  if (!req.user || req.user.role !== "Citizen") {
    return cb(new Error("Only citizens can upload evidence"), false);
  }
  if (
    file.mimetype.startsWith("image/") ||
    file.mimetype.startsWith("video/")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only images and videos are allowed"), false);
  }
};

export const uploadEvidence = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 
  }
});
