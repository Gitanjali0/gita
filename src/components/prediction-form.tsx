"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { BookOpen, Loader2, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { predictionSchema, type PredictionInput } from "@/lib/schemas";

type PredictionFormProps = {
  onPrediction: (data: PredictionInput) => void;
  isLoading: boolean;
};

export function PredictionForm({
  onPrediction,
  isLoading,
}: PredictionFormProps) {
  const form = useForm<PredictionInput>({
    resolver: zodResolver(predictionSchema),
    defaultValues: {
      attendance: 85,
      grades: 75,
      studyHours: 10,
      studyHabits: "",
    },
  });

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-md">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="font-headline">Your Academic Data</CardTitle>
        </div>
        <CardDescription>
          Enter your details to get an AI-powered result prediction.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onPrediction)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="attendance"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel>Attendance (%)</FormLabel>
                    <span className="text-sm font-medium text-primary">
                      {field.value}%
                    </span>
                  </div>
                  <FormControl>
                    <Slider
                      value={[field.value]}
                      onValueChange={(values) => field.onChange(values[0])}
                      max={100}
                      step={1}
                      aria-label="Attendance slider"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="grades"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel>Average Grade (%)</FormLabel>
                     <span className="text-sm font-medium text-primary">
                      {field.value}%
                    </span>
                  </div>
                  <FormControl>
                     <Slider
                      value={[field.value]}
                      onValueChange={(values) => field.onChange(values[0])}
                      max={100}
                      step={1}
                      aria-label="Average grade slider"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="studyHours"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center">
                    <FormLabel>Weekly Study Hours</FormLabel>
                    <span className="text-sm font-medium text-primary">
                      {field.value} hrs
                    </span>
                  </div>
                  <FormControl>
                    <Slider
                      value={[field.value]}
                      onValueChange={(values) => field.onChange(values[0])}
                      max={40}
                      step={1}
                      aria-label="Weekly study hours slider"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="studyHabits"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Study Habits</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I study in a quiet library, use flashcards, and review notes daily..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Predict My Score
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
