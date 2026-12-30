const OpenAI = require("openai");

// Created on first use, because new OpenAI() throws without a key
// and would stop the whole server from starting
let openai;
function getClient() {
  if (!openai) openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return openai;
}

function isConfigured() {
  return Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_MODEL);
}

// dataUrl must be a full data URL, like "data:image/jpeg;base64,..."
async function analyzeImage(dataUrl) {
  const response = await getClient().responses.create({
    model: process.env.OPENAI_MODEL,
    max_output_tokens: 100,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: 'Identify the food in this image as one or two words, for example "apple". Also estimate the total weight in grams of the edible portion shown, using visible objects such as plates or cutlery for scale. If you are not sure what the food is, return "unknown" and 0 grams.',
          },
          { type: "input_image", image_url: dataUrl, detail: "low" },
        ],
      },
    ],
    // Makes the model reply with JSON that matches this schema: { "food": "apple", "estimated_grams": 180 }
    text: {
      format: {
        type: "json_schema",
        name: "food_guess",
        strict: true,
        schema: {
          type: "object",
          properties: {
            food: { type: "string" },
            estimated_grams: { type: "number" },
          },
          required: ["food", "estimated_grams"],
          additionalProperties: false,
        },
      },
    },
  });

 const guess=JSON.parse(response.output_text)
 return {
    food: String(guess.food).trim().slice(0, 60),
    estimated_grams: Math.min(2000, Math.max(0, Math.round(guess.estimated_grams)||0)),
 };
}

module.exports = { analyzeImage, isConfigured };
