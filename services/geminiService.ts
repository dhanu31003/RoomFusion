import { GoogleGenAI, Modality, Type } from "@google/genai";

// According to guidelines, API key must be from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

// Helper to convert File/Blob to a Gemini API Part
const fileToGenerativePart = async (file: File | Blob) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export interface FusionResult {
    generatedImage: string; // base64 encoded image data
    suggestions: string | null; // text suggestions for further edits
}

export interface ShoppingItem {
    itemName: string;
    description: string;
    boundingBox: [number, number, number, number]; // [x_min, y_min, x_max, y_max] as percentages
}

export const generateFusedImage = async (prompt: string, imageFile: File | Blob): Promise<FusionResult> => {
    if (!prompt || !imageFile) {
        throw new Error("A prompt and an image file are required.");
    }

    try {
        const imagePart = await fileToGenerativePart(imageFile);
        const model = 'gemini-2.5-flash-image-preview';

        const textPrompt = `You are a world-class photorealistic interior design artist. Your task is to expertly edit the provided image.
        Instruction: "${prompt}".
        Integrate this change seamlessly. The result must be photorealistic, matching the original image's lighting, shadows, perspective, and style with extreme precision.
        IMPORTANT:
        1.  You must ONLY perform the requested change. Do not alter any other part of the room.
        2.  You MUST return the modified image. Failure to return an image is not an option.
        3.  After the image, provide a short, markdown-formatted list of 3-4 suggestions for other items that would complement the new look.`;

        const contents = {
            parts: [ imagePart, { text: textPrompt } ],
        };

        const config = {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        };

        const response = await ai.models.generateContent({
            model,
            contents,
            config
        });
        
        let generatedImage = '';
        let suggestions: string | null = null;
        
        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    generatedImage = part.inlineData.data;
                } else if (part.text) {
                    suggestions = part.text;
                }
            }
        }

        if (!generatedImage) {
            throw new Error("The model did not return an image. This might be due to a safety policy or an unclear prompt. Please try rephrasing your request.");
        }

        return { generatedImage, suggestions };

    } catch (error) {
        console.error("Error calling Gemini API for image generation:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate image: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the image.");
    }
};


export const getShoppingSuggestions = async (imageFile: Blob, originalPrompt: string): Promise<ShoppingItem[]> => {
    try {
        const imagePart = await fileToGenerativePart(imageFile);
        const model = 'gemini-2.5-flash';

        const textPrompt = `Analyze the provided image. Identify the main furniture items, especially anything related to "${originalPrompt}". For each item, provide a product name, description, and its bounding box as percentages of image dimensions ([x_min, y_min, x_max, y_max]).`;

        const contents = {
            parts: [imagePart, { text: textPrompt }],
        };

        const config = {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    products: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                itemName: { type: Type.STRING, description: "Product name (e.g., 'Ergonomic Gaming Chair')." },
                                description: { type: Type.STRING, description: "A short, appealing description." },
                                boundingBox: { 
                                    type: Type.ARRAY,
                                    items: { type: Type.NUMBER },
                                    description: "Bounding box [x_min, y_min, x_max, y_max] as percentages (0.0 to 1.0)."
                                }
                            },
                            required: ["itemName", "description", "boundingBox"]
                        }
                    }
                },
                required: ["products"]
            }
        };

        const response = await ai.models.generateContent({
            model,
            contents,
            config
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        return result.products || [];

    } catch (error) {
        console.error("Error calling Gemini API for shopping suggestions:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to get shopping suggestions: ${error.message}`);
        }
        throw new Error("An unknown error occurred while getting shopping suggestions.");
    }
};