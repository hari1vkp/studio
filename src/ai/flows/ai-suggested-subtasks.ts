'use server';
/**
 * @fileOverview An AI agent to suggest subtasks and estimate timelines for a given task description.
 *
 * - suggestSubtasks - A function that suggests subtasks and estimates timelines based on a task description.
 * - SuggestSubtasksInput - The input type for the suggestSubtasks function.
 * - SuggestSubtasksOutput - The return type for the suggestSubtasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSubtasksInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('The detailed description of the main task.'),
  toolsAndData: z
    .string()
    .optional()
    .describe(
      'Any available tools or data that might be relevant for completing the task.'
    ),
});
export type SuggestSubtasksInput = z.infer<typeof SuggestSubtasksInputSchema>;

const SuggestSubtasksOutputSchema = z.object({
  subtasks: z
    .array(z.string())
    .describe('Suggested subtasks to complete the main task.'),
  estimatedTimeline: z
    .string()
    .describe('An estimated timeline for completing all subtasks.'),
});
export type SuggestSubtasksOutput = z.infer<typeof SuggestSubtasksOutputSchema>;

export async function suggestSubtasks(
  input: SuggestSubtasksInput
): Promise<SuggestSubtasksOutput> {
  return suggestSubtasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSubtasksPrompt',
  input: {schema: SuggestSubtasksInputSchema},
  output: {schema: SuggestSubtasksOutputSchema},
  prompt: `You are an expert project manager. Given the following task description and available tools/data, suggest a list of subtasks required to complete the task and provide an estimated timeline for completion.

Task Description: {{{taskDescription}}}
Available Tools/Data: {{{toolsAndData}}}

Subtasks: (Provide a numbered list of subtasks)
Estimated Timeline: (Provide a timeline estimate)`, // Using Handlebars
});

const suggestSubtasksFlow = ai.defineFlow(
  {
    name: 'suggestSubtasksFlow',
    inputSchema: SuggestSubtasksInputSchema,
    outputSchema: SuggestSubtasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
