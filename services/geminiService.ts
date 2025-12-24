
import { GoogleGenAI } from "@google/genai";

// Generate professional audit insights based on COSO framework
export const generateAuditInsight = async (findings: string) => {
  // Use process.env.API_KEY directly as per SDK requirements.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بصفتك خبير مراجعة داخلية متخصص في إطار COSO، قم بتحليل الملاحظات التالية وتقديم توصيات مهنية: ${findings}`,
      config: {
        systemInstruction: "أنت مستشار مراجعة داخلية خبير. قدم نصائح دقيقة باللغة العربية بناءً على معايير COSO الدولية. اجعل الرد منظماً بنقاط واضحة.",
        temperature: 0.7,
      },
    });

    // Directly access the .text property of the response object as it is a getter.
    return response.text || "لم يتم التوصل إلى نتائج.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "حدث خطأ أثناء تحليل البيانات.";
  }
};
