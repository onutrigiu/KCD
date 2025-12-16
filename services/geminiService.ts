import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ReceiptData, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to convert file to base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

const receiptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    storeName: { type: Type.STRING, description: "Nome do estabelecimento ou loja." },
    date: { type: Type.STRING, description: "Data da compra no formato DD/MM/AAAA." },
    totalAmount: { type: Type.NUMBER, description: "Valor total da nota." },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING, description: "Nome ou descrição do produto/serviço." },
          quantity: { type: Type.NUMBER, description: "Quantidade comprada." },
          unitPrice: { type: Type.NUMBER, description: "Preço unitário do item." },
          totalPrice: { type: Type.NUMBER, description: "Preço total do item (qtd * unitário)." },
          category: {
            type: Type.STRING,
            enum: Object.values(Category),
            description: "Categoria contábil do item."
          }
        },
        required: ["description", "totalPrice", "category"]
      }
    },
    summaryText: { 
      type: Type.STRING, 
      description: "Um resumo textual." 
    }
  },
  required: ["storeName", "totalAmount", "items"]
};

export const processReceiptImage = async (file: File): Promise<ReceiptData> => {
  try {
    const base64Data = await fileToBase64(file);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data
            }
          },
          {
            text: `Analise esta imagem de nota fiscal/cupom. Extraia os dados com precisão.
            
            IMPORTANTE SOBRE VALORES:
            - Identifique o PREÇO UNITÁRIO e o PREÇO TOTAL de cada item. Se só houver um valor, assuma que unitário e total são iguais (se qtd for 1).
            
            Categorize cada item em uma das seguintes categorias contábeis: Alimentação, Transporte, Manutenção, Reparo, Material de Escritório, Saúde, Lazer, Outros.
            Se a data não for visível, tente estimar ou deixe em branco.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: receiptSchema,
        temperature: 0.1 // Lower temperature for stricter data extraction
      }
    });

    const text = response.text;
    if (!text) throw new Error("Não foi possível gerar resposta da IA.");

    const data = JSON.parse(text) as ReceiptData;
    return data;

  } catch (error) {
    console.error("Erro ao processar nota fiscal:", error);
    throw new Error("Falha ao analisar a imagem. Tente novamente com uma foto mais nítida.");
  }
};