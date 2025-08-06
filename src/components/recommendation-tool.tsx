'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { suggestDrinkPairing } from '@/ai/flows/drink-pairing-suggestion';
import type { SuggestDrinkPairingOutput } from '@/ai/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  previousOrders: z.string().min(10, 'Please tell us a bit more about what you usually order.'),
  preferences: z.string().min(10, 'Please describe your preferences.'),
});

type FormData = z.infer<typeof formSchema>;

export function RecommendationTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestDrinkPairingOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      previousOrders: '',
      preferences: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setResult(null);
    try {
      // For GitHub Pages deployment, AI is temporarily disabled
      // You can enable this when deploying to a server that supports server actions
      /*
      const response = await suggestDrinkPairing(data);
      setResult(response);
      */
      
      // Temporary placeholder response for static deployment
      const response: SuggestDrinkPairingOutput = {
        suggestedPairing: "AI recommendations are temporarily disabled in the static version. Please visit our live server for personalized drink suggestions based on your preferences.",
        reason: "This is a placeholder message. The AI features will be available when deployed to a server environment."
      };
      setResult(response);
    } catch (error) {
      console.error('Failed to get suggestion:', error);
      toast({
        title: 'An error occurred.',
        description: 'Failed to get a suggestion. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="previousOrders"
            render={({ field }) => (
              <FormItem>
                <FormLabel>What are some of your previous orders?</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., I usually get an oat milk latte or a black cold brew." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="preferences"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Any preferences? (sweet, strong, milky, etc.)</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., I like my coffee strong and not too sweet. I'm open to trying new pastries." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? 'Thinking...' : 'Get Suggestion'}
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-8 bg-secondary/50">
          <CardHeader>
             <div className="flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-primary" />
              <CardTitle className="font-headline">Our Suggestion For You</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
                <h3 className="font-semibold text-lg">{result.suggestedPairing}</h3>
                <p className="text-muted-foreground mt-1">{result.reason}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
