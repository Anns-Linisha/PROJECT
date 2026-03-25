const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: './server/.env' });

async function testModels() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
        console.error("No API key found");
        return;
    }

    const genAI = new GoogleGenerativeAI(key);
    const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];

    for (const modelName of models) {
        console.log(`Testing model: ${modelName}`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Say hello");
            const response = await result.response;
            console.log(`✅ Success with ${modelName}: ${response.text()}`);
        } catch (error) {
            console.error(`❌ Failed with ${modelName}:`, error.message);
            if (error.response) {
                console.error("Response data:", error.response.data);
            }
        }
        console.log("-------------------");
    }
}

testModels();
