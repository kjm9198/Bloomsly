import { VertexAI } from '@google-cloud/vertexai';

const project = process.env.GOOGLE_CLOUD_PROJECT_ID;
const location = process.env.GOOGLE_CLOUD_LOCATION || 'us-central1';
const modelName = process.env.GOOGLE_VERTEX_MODEL || 'gemini-1.5-flash';

if (!project) {
    console.error('Missing GOOGLE_CLOUD_PROJECT_ID');
    process.exit(1);
}

const vertexAI = new VertexAI({ project, location });

async function testVertexAI() {
    try {
        const model = vertexAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: 'Test prompt for Vertex AI' }] }],
            generationConfig: { maxOutputTokens: 64, temperature: 0.7 },
        });

        const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
        console.log('API Response:', text);
    } catch (error) {
        console.error('API Test Error:', error);
        process.exit(1);
    }
}

testVertexAI();