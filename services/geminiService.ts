
import { GoogleGenAI, Type } from "@google/genai";
import type { Difficulty, QuestionPaper } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. Please set your API key for the app to function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_HERE" });

const questionPaperSchema = {
    type: Type.OBJECT,
    properties: {
        subject: { type: Type.STRING },
        maxMarks: { type: Type.NUMBER },
        time: { type: Type.STRING },
        sections: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    instructions: { type: Type.STRING },
                    marks: { type: Type.STRING },
                    questions: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                id: { type: Type.NUMBER },
                                text: { type: Type.STRING },
                            },
                        },
                    },
                },
            },
        },
    },
};

const randomQuestionsSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            id: { type: Type.NUMBER },
            text: { type: Type.STRING },
        },
    }
};

export const generateQuestionPaper = async (subject: string, difficulty: Difficulty): Promise<QuestionPaper> => {
    const prompt = `
        You are an expert Question Paper Generator for academic subjects.
        Generate a complete question paper for the subject "${subject}" with a difficulty level of "${difficulty}".
        The paper should follow these rules strictly:
        - Total Marks: 100
        - Time Allotted: 3 Hours

        The paper must have three sections: Section A, Section B, and Section C.

        - Section A:
        - Must contain exactly 10 questions (numbered 1 to 10).
        - Each question is worth 2 marks.
        - The questions should be a mix of theory and simple programming problems.
        - The title should be "Section A".
        - The instructions for this section should be "Answer ALL Questions".
        - The marks breakdown should be "(10 × 2 = 20 Marks)".

        - Section B:
        - Must contain exactly 10 questions (numbered 11 to 20).
        - Each question is worth 5 marks.
        - The title should be "Section B".
        - The instructions for this section should be "Answer ANY FIVE".
        - The marks breakdown should be "(5 × 5 = 25 Marks)".

        - Section C:
        - Must contain exactly 5 questions (numbered 21 to 25).
        - Each question is worth 10 marks.
        - The title should be "Section C".
        - The instructions for this section should be "Answer ALL Questions".
        - The marks breakdown should be "(5 × 10 = 50 Marks)".

        Ensure the questions are relevant to the standard syllabus for "${subject}".
        Return the result as a JSON object matching the provided schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: questionPaperSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const paperData = JSON.parse(jsonText);
        
        return {
            ...paperData,
            id: crypto.randomUUID(),
            difficulty,
            generatedAt: new Date().toISOString(),
        };

    } catch (error) {
        console.error("Error generating question paper:", error);
        throw new Error("Failed to generate question paper. Please check your API key and try again.");
    }
};


export const generateRandomQuestions = async (subject: string): Promise<any> => {
    const prompt = `
        You are an AI assistant specialized in creating educational content.
        Generate a list of 15 random questions for the subject "${subject}".
        The questions should be a mix of theory and coding problems, covering various topics within the subject.
        Return the result as a JSON array of objects, where each object has an "id" and a "text" property.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: randomQuestionsSchema,
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch(error) {
        console.error("Error generating random questions:", error);
        throw new Error("Failed to generate random questions. Please check your API key and try again.");
    }
};
