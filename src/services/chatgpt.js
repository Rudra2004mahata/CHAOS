const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function processTextWithGPT(text) {
  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: `Extract: name, age, job title, company, location from this text: ${text}` }
    ]
  });

  return completion.choices[0].message.content;
}

module.exports = processTextWithGPT;
