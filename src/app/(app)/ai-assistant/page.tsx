import { AiAssistantForm } from '@/components/app/ai-assistant-form';

export default function AiAssistantPage() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground">
          Let AI help you break down tasks. Describe a task to get suggested sub-tasks and an estimated timeline.
        </p>
      </div>
      <AiAssistantForm />
    </div>
  );
}
