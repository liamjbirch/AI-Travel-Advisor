
import { GoogleGenAI } from "@google/genai";
import type { SearchFormData } from '../types';
import { BUDGET_OPTIONS } from '../constants';
import { CATEGORIES } from '../constants/categories';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateExperiences = async (
  formData: SearchFormData,
  language: 'en' | 'es'
): Promise<string> => {
  const {
    cityOrAirport,
    budget,
    dateFrom,
    dateTo,
    distance,
    experienceLevel,
    limitations,
  } = formData;

  const budgetText = BUDGET_OPTIONS[budget][language];
  const languageInstruction = language === 'es' 
    ? "Por favor, proporciona toda tu respuesta en español."
    : "Please provide your entire response in English.";
    
  const categoryList = CATEGORIES.join(', ');

  const prompt = `
${languageInstruction}

I am a traveler with a relatively high amount of traveling experience and you are my guide. I will provide you with some information about me and where I will be visiting, and you will suggest to me the most incredible experiences for the time of year that I'm going. Here are the details I will provide you with:

1. I will be traveling to ${cityOrAirport}
2. I have a budget to try ${budgetText} experiences
3. I will be visiting from ${dateFrom} to ${dateTo}
4. I will be willing to travel up to ${distance}km from ${cityOrAirport}
5. On a scale of 1 to 10, 1 being a newbie, and 10 being the most experienced traveler in the world, I consider myself a ${experienceLevel}.
6. Please consider the following special travel limitations: ${limitations || 'None'}

Please provide responses in a table format. 
In column 1 you will provide the category that experience falls into. Please ONLY use one of the following categories: ${categoryList}.
In column 2 the title of each experience.
In column 3 the description of the experience.
In column 4 links to websites where these experiences can be booked.

Use a pipe character '|' to separate the columns. Do not include headers. Each experience should be on a new line. Also do not ever respond with any kind of html code like line breaks or asterisks to signify bold text. Only provide plain text and new lines to break text up, never code.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to fetch experiences from Gemini API.");
  }
};
