import { GoogleGenAI } from "@google/genai";
import type { Aircraft } from '../types';

export const generateFlightStatus = async (aircraft: Aircraft): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const systemInstruction = "Eres un guionista de Hollywood especializado en crear historias de ficción cortas, inesperadas y dramáticas que ocurren en vuelos comerciales.";
    const contents = `Para el vuelo ${aircraft.flightNumber} que va de ${aircraft.from.name} a ${aircraft.to.name}, y que ha completado el ${aircraft.progress.toFixed(0)}% de su trayecto, crea una historia de ficción breve, dramática y completamente inesperada sobre un evento que está ocurriendo a bordo. La historia debe ser muy concisa, no más de 3 o 4 frases. NO generes un informe de estado técnico. En su lugar, invéntate un cuento sorprendente. Podría ser un misterio, un drama personal entre la tripulación, un evento paranormal, un thriller de espías o incluso una comedia absurda. Sé creativo y asegúrate de que cada historia sea única. Empieza la historia directamente, sin preámbulos.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error al generar el estado del vuelo:", error);
    return "La comunicación con la torre de control se ha perdido. No se pudo generar la historia del vuelo.";
  }
};