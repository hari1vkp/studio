'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getAiSuggestions } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Bot, ClipboardList, Clock, Loader2 } from 'lucide-react';
import type { SuggestSubtasksOutput } from '@/ai/flows/ai-suggested-subtasks';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  taskDescription: z.string().min(10, { message: 'Please provide a more detailed task description.' }),
  toolsAndData: z.string().optional(),
});

export function AiAssistantForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestSubtasksOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      taskDescription: '',
      toolsAndData: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    const response = await getAiSuggestions(values);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    }

    setIsLoading(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Task Details</CardTitle>
          <CardDescription>Provide as much detail as possible for the best suggestions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="taskDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Task Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Launch a new marketing campaign for our new product. This includes creating social media assets, writing blog posts, and setting up an email newsletter."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="toolsAndData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Tools & Data (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., We have access to Figma for design, Google Analytics for data, and Mailchimp for emails."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Bot className="mr-2 h-4 w-4" />
                )}
                Get Suggestions
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>AI Suggestions</CardTitle>
          <CardDescription>Here are the sub-tasks and timeline suggested by the AI.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64 border-2 border-dashed rounded-lg">
              <Bot className="h-12 w-12 mb-4" />
              <p>Your suggestions will appear here.</p>
            </div>
          )}
          {result && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><Clock className="size-4"/> Estimated Timeline</h3>
                <p className="text-sm text-muted-foreground">{result.estimatedTimeline}</p>
              </div>
              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><ClipboardList className="size-4"/> Suggested Sub-tasks</h3>
                <ul className="space-y-2 list-decimal list-inside text-sm text-muted-foreground">
                  {result.subtasks.map((subtask, index) => (
                    <li key={index}>{subtask}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
