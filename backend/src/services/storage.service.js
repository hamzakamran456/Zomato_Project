const ImageKit = require("imagekit");

const imageKit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(fileBuffer, fileName) {
  try {
    // Convert file buffer to base64 (REQUIRED for videos/images)
    const base64File = fileBuffer.toString("base64");

    const result = await imageKit.upload({
      file: base64File, // must be base64 or URL
      fileName: fileName,
    });

    console.log("✅ Uploaded successfully:", result.url);
    return result;
  } catch (error) {
    console.error("❌ ImageKit Upload Error:", error);
    throw error;
  }
}

module.exports = { uploadFile };
