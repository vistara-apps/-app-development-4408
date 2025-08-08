import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({ 
  apiKey: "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", 
  baseURL: "https://openrouter.ai/api/v1", 
  dangerouslyAllowBrowser: true, 
});

export function useAI() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTip = async (context, routines = []) => {
    setIsGenerating(true);
    
    try {
      const routineContext = routines.length > 0 
        ? `User routines: ${routines.map(r => `${r.name} (${r.timeWindow})`).join(', ')}`
        : '';

      const prompt = `Generate a practical, actionable micro-tip for ${context}. 
        ${routineContext}
        
        Requirements:
        - Keep it under 100 words
        - Make it immediately actionable
        - Focus on small, achievable improvements
        - Be specific and practical
        - Avoid generic advice
        
        Return only the tip content, no extra formatting.`;

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert productivity and wellness coach who specializes in creating actionable micro-tips that can be implemented immediately."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      const tipContent = completion.choices[0]?.message?.content?.trim();
      
      if (!tipContent) {
        throw new Error('No tip content generated');
      }

      return {
        id: `ai-${Date.now()}`,
        content: tipContent,
        category: context,
        contextTags: [context, 'AI-generated'],
        createdAt: new Date().toISOString(),
        isPremium: false,
      };
    } catch (error) {
      console.error('Failed to generate tip:', error);
      // Return a fallback tip
      return {
        id: `fallback-${Date.now()}`,
        content: "Take a 2-minute break to stretch your neck and shoulders. Roll your shoulders back 5 times, then gently tilt your head side to side.",
        category: context,
        contextTags: [context, 'fallback'],
        createdAt: new Date().toISOString(),
        isPremium: false,
      };
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateTip,
    isGenerating,
  };
}