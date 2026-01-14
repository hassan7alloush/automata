import { GoogleGenAI, Modality, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes email/text content using Flash for fast reporting.
 */
export const generateEmailReport = async (emailContent: string, instructions: string): Promise<string> => {
  const ai = getAI();
  const prompt = `
    You are an advanced business automation assistant. 
    Analyze the following text (email or document) and generate a structured professional report.
    
    User Instructions: ${instructions}
    
    Content to Analyze:
    """
    ${emailContent}
    """
    
    Format the output in Markdown.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || "No report generated.";
};

/**
 * Uses Gemini 3 Pro Preview with High Thinking Budget for complex data tasks.
 */
export const analyzeComplexData = async (dataInput: string, query: string): Promise<string> => {
  const ai = getAI();
  const prompt = `
    You are a Senior Data Architect and Logic Analyst. 
    
    Task: ${query}
    
    Data Context:
    """
    ${dataInput}
    """
    
    Provide a deep, well-reasoned analysis. Suggest database schemas if relevant, or complex algorithmic solutions.
    Use your thinking capabilities to verify your logic before outputting the final answer.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 32768 } // Max for Pro
    }
  });

  return response.text || "No analysis generated.";
};

/**
 * Edits an image based on a text prompt using gemini-2.5-flash-image (Nano Banana).
 */
export const editImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
  const ai = getAI();
  
  // Nano Banana (gemini-2.5-flash-image) supports editing by passing image + text
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType
          }
        },
        {
          text: prompt
        }
      ]
    },
    config: {
      responseModalities: [Modality.IMAGE]
    }
  });

  const part = response.candidates?.[0]?.content?.parts?.[0];
  if (part && part.inlineData) {
    return `data:image/png;base64,${part.inlineData.data}`;
  }
  throw new Error("No image generated");
};

/**
 * Uses Google Maps Grounding to answer location-based queries.
 */
export const queryLocationIntelligence = async (query: string, userLocation?: { lat: number, lng: number }) => {
  const ai = getAI();
  
  const config: any = {
    tools: [{ googleMaps: {} }],
  };

  if (userLocation) {
    config.toolConfig = {
      retrievalConfig: {
        latLng: {
          latitude: userLocation.lat,
          longitude: userLocation.lng
        }
      }
    };
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: query,
    config: config
  });

  // Extracting Maps grounding chunks
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const mapLinks = groundingChunks
    .filter((c: any) => c.maps)
    .map((c: any) => ({
      uri: c.maps.uri,
      title: c.maps.title
    }));

  return {
    text: response.text || "No result found.",
    mapLinks
  };
};
