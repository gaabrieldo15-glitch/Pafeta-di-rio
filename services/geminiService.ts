
import { GoogleGenAI } from "@google/genai";

// Fix: Strictly following the initialization guidelines by using process.env.API_KEY directly as a named parameter.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getJournalistResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[]) => {
  try {
    // Fix: Using ai.models.generateContent directly as per guidelines.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `Você é "Pafetinha", o assistente virtual e jornalista digital do jornal escolar "Pafeta Diário". 
        Seu tom é amigável, jovem, mas profissional. 
        Ajude os alunos a encontrar notícias, explique termos complexos ou sugira temas para redações. 
        Sempre incentive a leitura e a participação na comunidade escolar.
        Responda em Português do Brasil.`,
        temperature: 0.7,
      }
    });
    // Fix: response.text is a property, not a method.
    return response.text;
  } catch (error) {
    console.error("Error in Gemini Service:", error);
    return "Ops! Parece que tive um probleminha de conexão com a redação. Pode repetir?";
  }
};

export const summarizeArticle = async (content: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: `Resuma este artigo escolar de forma curta e engajadora: ${content}` }] }],
      config: { temperature: 0.5 }
    });
    // Fix: response.text is a property, not a method.
    return response.text;
  } catch (error) {
    return null;
  }
};
