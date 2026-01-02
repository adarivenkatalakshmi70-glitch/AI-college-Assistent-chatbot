
import { GoogleGenAI, GenerateContentResponse, FunctionDeclaration, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { COURSES } from "../data/courses";

const getCourseDetailsDeclaration: FunctionDeclaration = {
  name: 'get_course_details',
  parameters: {
    type: Type.OBJECT,
    description: 'Retrieve detailed information about a specific course.',
    properties: {
      courseCode: {
        type: Type.STRING,
        description: 'The code of the course (e.g., CS101, BUS205).',
      },
    },
    required: ['courseCode'],
  },
};

const listCoursesDeclaration: FunctionDeclaration = {
  name: 'list_courses',
  parameters: {
    type: Type.OBJECT,
    description: 'List courses available in the catalog.',
    properties: {
      department: {
        type: Type.STRING,
        description: 'Filter by department.',
      },
      level: {
        type: Type.STRING,
        description: 'Filter by level (Undergraduate or Postgraduate).',
      },
    },
  },
};

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async *streamChat(message: string) {
    const chat = this.ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.1, // Low temperature for high precision and brevity
        thinkingConfig: { thinkingBudget: 4000 },
        tools: [
          { googleSearch: {} },
          { functionDeclarations: [getCourseDetailsDeclaration, listCoursesDeclaration] }
        ]
      }
    });

    try {
      let response = await chat.sendMessageStream({ message });
      
      for await (const chunk of response) {
        if (chunk.functionCalls) {
          for (const fc of chunk.functionCalls) {
            let result: any = "No data found.";
            
            if (fc.name === 'get_course_details') {
              const code = (fc.args as any).courseCode.toUpperCase();
              result = COURSES.find(c => c.code === code) || `Course ${code} not found.`;
            } else if (fc.name === 'list_courses') {
              const args = fc.args as any;
              let filtered = COURSES;
              if (args.department) filtered = filtered.filter(c => c.department.toLowerCase().includes(args.department.toLowerCase()));
              if (args.level) filtered = filtered.filter(c => c.level === args.level);
              result = filtered.map(c => ({ code: c.code, name: c.name }));
            }

            const nextResponse = await chat.sendMessageStream({
              message: {
                role: 'user',
                parts: [{ text: `Tool result: ${JSON.stringify(result)}. Now summarize very briefly per your rules.` }]
              }
            } as any);
            
            for await (const nextChunk of nextResponse) {
              yield nextChunk as GenerateContentResponse;
            }
          }
        } else {
          yield chunk as GenerateContentResponse;
        }
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
