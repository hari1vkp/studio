'use server';

import { suggestSubtasks, type SuggestSubtasksInput } from '@/ai/flows/ai-suggested-subtasks';

export async function getAiSuggestions(input: SuggestSubtasksInput) {
  try {
    const result = await suggestSubtasks(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get AI suggestions.' };
  }
}
