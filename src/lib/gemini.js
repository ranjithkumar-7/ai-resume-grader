import { GoogleGenAI } from '@google/genai';
import constants from '../../constants.js';

export const analyzeResume = async (base64Data, apiKey) => {
    // Uses the user's provided apiKey or falls back to VITE_GEMINI_API_KEY
    const keyToUse = apiKey || import.meta.env.VITE_GEMINI_API_KEY;

    if (!keyToUse) {
        throw new Error('No Gemini API key provided. Please provide one in the UI or in the .env file.');
    }

    const ai = new GoogleGenAI({ apiKey: keyToUse });

    // Create a version of the prompt that doesn't expect text injected below it
    const prompt = constants.ANALYZE_RESUME_PROMPT.replace('\nDocument text:\n{{DOCUMENT_TEXT}}', '');

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { text: prompt },
                {
                    inlineData: {
                        data: base64Data,
                        mimeType: "application/pdf"
                    }
                }
            ],
            config: {
                responseMimeType: 'application/json',
            }
        });

        const respText = response.text;
        return JSON.parse(respText);
    } catch (err) {
        console.error('Gemini API Error:', err);
        throw new Error('Failed to analyze resume with AI. Please check your API key and try again.');
    }
};
