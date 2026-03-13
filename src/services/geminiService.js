import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

console.log('[GeminiService] API Key loaded:', !!API_KEY, API_KEY ? `${API_KEY.substring(0, 8)}...` : 'undefined');

if (!API_KEY || API_KEY === 'your_api_key_here' || API_KEY.trim() === '') {
  console.error('[GeminiService] ERROR: No valid API key found in .env file!');
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Use the Gemini 2.5 Flash model
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export const sendMessageToGemini = async (message) => {
  console.log('[GeminiService] sendMessageToGemini called with:', message);
  
  try {
    console.log('[GeminiService] Calling Gemini API...');
    const result = await model.generateContent(message);
    console.log('[GeminiService] Response received');
    
    const response = await result.response;
    const text = response.text();
    console.log('[GeminiService] Response text:', text.substring(0, 100) + '...');
    
    return text;
  } catch (error) {
    console.error('[GeminiService] Error details:', error.message);
    console.error('[GeminiService] Error cause:', error.cause);
    console.error('[GeminiService] Full error:', error);
    throw error;
  }
};

// Also export generateResponse for compatibility
export const generateResponse = sendMessageToGemini;
