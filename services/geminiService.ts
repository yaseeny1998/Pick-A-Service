import { GoogleGenAI } from "@google/genai";
import { QuoteRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCleaningConsultation = async (request: QuoteRequest): Promise<string> => {
  try {
    const prompt = `
      You are a senior technical consultant for "Pick A Service", a premier glass cleaning company in Hyderabad.
      
      The user is asking for a consultation/quote for a building with these details:
      - Building Type: ${request.buildingType}
      - Floors: ${request.floors}
      - Service Interested In: ${request.serviceType}
      - Additional Notes: ${request.message || "None"}

      Our services include: Glass Cleaning, Facade Cleaning, Window Cleaning, and High-rise Property maintenance.
      We use ropes, lifts, and scaffolding. We offer streak-free finishes and shine restoration.
      
      Please provide a professional, polite, and knowledgeable response (approx 100-150 words). 
      1. Acknowledge their specific needs based on the floor count (mention safety equipment if high-rise).
      2. Explain briefly how we would approach this specific job.
      3. End with a welcoming closing inviting them to schedule a site visit at our Kukatpally office.
      
      Do not give a specific price in INR, but mention factors that influence the cost.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Thank you for your interest. We will analyze your request and get back to you shortly.";
  } catch (error) {
    console.error("Error fetching AI consultation:", error);
    return "We are currently experiencing high traffic on our consultation system. Please call us directly for an immediate response.";
  }
};
