import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getFarmAdvice(context: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: context,
      config: {
        systemInstruction: "Tu es un assistant agricole expert (AgriGest AI). Tu donnes des conseils précis, écologiques et économiquement viables pour la gestion d'une ferme. Réponds de manière concise en français.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Désolé, je ne peux pas vous conseiller pour le moment. Vérifiez votre connexion.";
  }
}

export async function analyzeSoil(ph: number, humidity: number, nitrogen: string) {
    const prompt = `Analyse l'état du sol avec ces paramètres : pH=${ph}, Humidité=${humidity}%, Azote=${nitrogen}. Donne 2 recommandations concrètes.`;
    return getFarmAdvice(prompt);
}
