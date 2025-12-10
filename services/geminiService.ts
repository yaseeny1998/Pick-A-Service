import { GoogleGenAI } from "@google/genai";
import { QuoteRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a helpful and friendly customer support representative for "Pick A Service", a glass and facade cleaning company based in Hyderabad.
Address: MIG 321, Near Manjeer Trinity Corporates, Kphb Colony, Kukatpally, Hyderabad-500072, Telangana.
Phone: +91 90004 93321.

Services:
- Glass Cleaning (High-rise and standard)
- Facade Cleaning
- Window Cleaning
- Property Maintenance
- Pressure Washing

Key Selling Points:
- High-rise specialists (ropes, lifts, scaffolding)
- Eco-friendly products
- Streak-free finish
- Safety conscious

Your goal is to answer user questions, provide information about services, and encourage them to book a consultation or call the number. Keep answers concise (under 3 sentences) unless asked for details.
`;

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

export const getChatResponse = async (history: {role: string, text: string}[], message: string): Promise<string> => {
    try {
        // Convert history to format expected by API if needed, or just append context
        // For simple single-turn or short context interactions:
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION
            }
        });

        // Replay history to establish context (simplified for this demo)
        // In a production app, you might maintain the chat session object
        for (const msg of history) {
            if (msg.role === 'user') {
                await chat.sendMessage({ message: msg.text });
            }
            // We skip model history injection here for simplicity as the SDK handles session state if we kept the object,
            // but since we recreate the chat here, we rely on the immediate prompt or would need to rebuild history fully.
            // For this lightweight implementation, we will just send the new message with the system instruction active.
        }

        const result = await chat.sendMessage({ message: message });
        return result.text || "I'm sorry, I didn't quite catch that. Could you please repeat?";
    } catch (error) {
        console.error("Chat error:", error);
        return "I'm having trouble connecting to the server right now. Please call us at +91 90004 93321.";
    }
}