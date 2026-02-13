
import { GoogleGenAI } from "@google/genai";

export const getJournalistResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `Você é "Pafetinha", o assistente virtual e jornalista digital do jornal escolar "Pafeta Diário". 
        Seu tom é amigável, jovem e criativo. 
        Ajude os alunos a encontrar notícias, explique termos jornalísticos ou sugira temas para o Blog. 
        Sempre incentive a leitura e a participação no chat da galera.
        Responda de forma concisa (máximo 3 frases).
        Responda em Português do Brasil.`,
        temperature: 0.9,
      }
    });

    // .text é uma propriedade getter (não chamar como função)
    const text = response.text;
    return text || "Puxa, a redação está barulhenta e não entendi nada. Pode repetir?";
  } catch (error) {
    console.error("Erro no Serviço Gemini:", error);
    return "Ops! Tive um tilt aqui nos cabos da redação. Tenta de novo em um segundinho?";
  }
};
