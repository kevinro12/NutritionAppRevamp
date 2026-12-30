const visionService = require("../services/visionService");

// Base64 images only: a plain https:// URL would make OpenAI fetch any link a user sends
const IMAGE_DATA_URL = /^data:image\/(jpeg|png|webp);base64,/;

async function analyzeImage(req, res) {
  try {
    if (!visionService.isConfigured()) {
      return res.status(503).json({ error: "Photo recognition is not set up on this server" });
    }

    // req.body is undefined in Express 5 when no JSON body is sent
    const dataUrl = req.body?.dataUrl;
    if (typeof dataUrl !== "string" || !IMAGE_DATA_URL.test(dataUrl)) {
      return res.status(400).json({ error: "dataUrl must be a base64 JPEG, PNG or WebP image" });
    }

    const result = await visionService.analyzeImage(dataUrl);
    res.json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "could not analyze image" });
  }
}

module.exports = { analyzeImage };
