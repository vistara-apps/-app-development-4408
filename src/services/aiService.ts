import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export interface TipGenerationContext {
  routine?: string;
  timeOfDay?: string;
  category?: string;
  userPreferences?: string[];
}

export async function generateContextualTip(context: TipGenerationContext): Promise<string> {
  try {
    const prompt = `Generate a brief, actionable micro-tip (2-3 sentences max) for someone during their ${context.routine || 'daily routine'}. 
    Time context: ${context.timeOfDay || 'any time'}
    Category: ${context.category || 'general productivity'}
    Keep it practical, non-intrusive, and immediately applicable. Focus on small improvements that can be implemented right now.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that provides brief, practical micro-tips for daily routines. Keep responses concise and actionable."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 100,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || "Stay focused on your current task and take a deep breath.";
  } catch (error) {
    console.error('Error generating tip:', error);
    return "Take a moment to organize your workspace for better focus.";
  }
}

export async function generatePersonalizedTips(userContext: any): Promise<string[]> {
  try {
    const prompt = `Generate 5 personalized micro-tips based on this user context: ${JSON.stringify(userContext)}. 
    Each tip should be 1-2 sentences, practical, and immediately actionable.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert productivity coach. Provide practical, personalized micro-tips."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 300,
      temperature: 0.8,
    });

    const response = completion.choices[0]?.message?.content || '';
    return response.split('\n').filter(tip => tip.trim().length > 0).slice(0, 5);
  } catch (error) {
    console.error('Error generating personalized tips:', error);
    return [
      "Start your day with a 2-minute planning session.",
      "Take a 30-second breathing break between tasks.",
      "Organize your workspace before starting work.",
      "Set a timer for focused work sessions.",
      "End your day by preparing tomorrow's priorities."
    ];
  }
}