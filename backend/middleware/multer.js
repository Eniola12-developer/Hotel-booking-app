// // middleware/multer.js
// import multer from "multer";

// // Use memory storage since we are uploading directly to Cloudinary
// const storage = multer.memoryStorage();

// const upload = multer({ storage });

// export default upload;

import multer from "multer";

// Store file in memory (for Cloudinary upload)
const storage = multer.memoryStorage();

const upload = multer({ storage });

export default upload; // ✅ default export
