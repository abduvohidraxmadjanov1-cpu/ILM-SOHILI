
import { GoogleGenAI } from "@google/genai";
import { Question, StudyPlan, Flashcard } from "../types";

const apiKey = process.env.API_KEY || ''; 

// Advanced Helper to clean and extract JSON from AI response
// This is "Military-Grade" parsing that ignores conversational filler.
const cleanJson = (text: string) => {
  if (!text) return "";
  
  // 1. Remove Markdown code blocks
  let cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
  
  // 2. robustly find the start and end of the JSON structure
  const firstBrace = cleaned.indexOf('{');
  const firstBracket = cleaned.indexOf('[');
  
  // Determine if we are looking for an Object or an Array based on which comes first
  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
    // We are looking for an object
    // Find the LAST closing brace to ensure we capture the full object
    const lastBrace = cleaned.lastIndexOf('}');
    if (lastBrace !== -1) {
      cleaned = cleaned.substring(firstBrace, lastBrace + 1);
    }
  } else if (firstBracket !== -1) {
    // We are looking for an array
    const lastBracket = cleaned.lastIndexOf(']');
    if (lastBracket !== -1) {
      cleaned = cleaned.substring(firstBracket, lastBracket + 1);
    }
  }

  return cleaned;
};

export const getAIExplanation = async (questionText: string, studentAnswer: string, language: string): Promise<string> => {
  if (!apiKey) return "AI Offline";

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert SAT tutor for Ilm Sohili. 
      The student speaks ${language}.
      The question is: "${questionText}".
      The student answered: "${studentAnswer}".
      Explain why the answer is right or wrong and provide a brief, high-impact tip for this specific SAT skill. 
      Keep it encouraging, professional, and concise (max 2 sentences).`,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "Unable to generate explanation.";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "An error occurred while contacting the AI tutor.";
  }
};

export const generatePracticeQuestion = async (skill: string, difficulty: string, language: string): Promise<Question | null> => {
  if (!apiKey) return null;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a single unique SAT Digital practice question for the skill: "${skill}". Difficulty: ${difficulty}. 
      The question should be in ${language} (if the skill is Math, translate the problem text; if Reading/Writing, keep passages in English but instructions in ${language}).
      Output MUST be valid JSON with this structure:
      {
        "text": "Question text here",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "The correct option text exactly matching one of the options",
        "explanation": "Brief explanation of the solution"
      }
      Do not include markdown formatting like \`\`\`json. Just the raw JSON string.`,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = cleanJson(response.text || "");
    if (!text) return null;
    
    try {
      const data = JSON.parse(text);
      return {
        id: `gen-${Date.now()}`,
        text: data.text,
        options: data.options,
        correctAnswer: data.correctAnswer,
        explanation: data.explanation,
        skill: skill,
        difficulty: difficulty as 'Easy' | 'Medium' | 'Hard'
      };
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError, "Raw Text:", text);
      return null;
    }
  } catch (error) {
    console.error("Error generating question:", error);
    return null;
  }
};

export const chatWithAI = async (message: string, history: string[], language: string): Promise<string> => {
  if (!apiKey) return "AI Offline";
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `System: You are an advanced AI Tutor for the SAT platform 'Ilm Sohili'. You speak ${language}.
      User asks: ${message}.
      Provide a helpful, smart, and concise response.`,
    });
    return response.text || "...";
  } catch (e) {
    return "Error connecting to AI.";
  }
};

export const generateStudyPlan = async (targetScore: number, date: string, language: string): Promise<StudyPlan | null> => {
  if (!apiKey) return null;
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a high-intensity SAT study plan.
      Target Score: ${targetScore}. Exam Date: ${date}. Language: ${language}.
      Create a 2-week simplified plan (JSON) with this structure:
      {
        "targetScore": ${targetScore},
        "examDate": "${date}",
        "weeks": [
          {
            "weekNumber": 1,
            "theme": "Theme of the week",
            "days": [
              { "day": "Monday", "focus": "Topic", "tasks": ["Task 1", "Task 2"], "estimatedTime": "2h" }
              // ... generate for Mon, Wed, Fri, Sat
            ]
          }
          // ... week 2
        ]
      }
      Return ONLY raw JSON.`,
      config: { responseMimeType: "application/json" }
    });
    
    const text = cleanJson(response.text || "{}");
    return JSON.parse(text);
  } catch (e) {
    console.error("Plan Error", e);
    return null;
  }
};

export const generateFlashcards = async (category: string, count: number, language: string): Promise<Flashcard[]> => {
  if (!apiKey) return [];
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate ${count} difficult SAT ${category} flashcards for a high-scorer.
      Language for definitions/explanations: ${language}.
      JSON Output:
      [
        { "id": "1", "front": "Term or Math Problem", "back": "Definition or Solution", "category": "${category}", "mastered": false }
      ]
      Return ONLY raw JSON.`,
      config: { responseMimeType: "application/json" }
    });
    
    const text = cleanJson(response.text || "[]");
    return JSON.parse(text);
  } catch (e) {
    return [];
  }
};

export const analyzeMathWork = async (imageBase64: string, questionText: string, language: string): Promise<string> => {
  if (!apiKey) return "AI Offline";

  try {
    const ai = new GoogleGenAI({ apiKey });
    // Remove header from base64 string if present (data:image/png;base64,...)
    const base64Data = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/png',
            },
          },
          {
            text: `You are a helpful SAT tutor. The student is working on this question: "${questionText}".
            Analyze the handwritten work in the image.
            1. Identify what steps they have taken.
            2. Point out any visible errors in calculation or logic.
            3. If the work is correct so far, encourage them.
            4. If the work is empty or unclear, give a hint about the first step.
            Language: ${language}. Keep it concise (max 3 sentences).`
          },
        ],
      },
    });

    return response.text || "Could not analyze image.";
  } catch (error) {
    console.error("Vision Error:", error);
    return "Error analyzing visual data.";
  }
};
