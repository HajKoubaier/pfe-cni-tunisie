
import { ChatMessage } from "../types";

export interface AIResponse {
  text: string;
  sources?: { title: string; uri: string }[];
}

/**
 * Version de getAIStreamingResponse supportant le streaming pour une interface plus fluide
 */
export const getAIStreamingResponse = async (
  userPrompt: string, 
  history: ChatMessage[] = [], 
  onChunk: (text: string) => void
): Promise<void> => {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userPrompt, history })
    });

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) return;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      onChunk(chunk);
    }
  } catch (error) {
    console.error("Streaming Error:", error);
    onChunk("Erreur IA.");
  }
};
export const getAIResponse = async (userPrompt: string, history: ChatMessage[] = []): Promise<AIResponse> => {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userPrompt, history })
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("AI Error:", error);
    return { text: "Désolé, une erreur est survenue." };
  }
};
