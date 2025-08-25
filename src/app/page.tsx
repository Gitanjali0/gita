"use client";

import { useState } from "react";
import type { PredictStudentResultsOutput } from "@/ai/flows/predict-student-results";
import { handlePrediction } from "@/app/actions";
import { Header } from "@/components/header";
import { PredictionForm } from "@/components/prediction-form";
import { PredictionResult } from "@/components/prediction-result";
import { useToast } from "@/hooks/use-toast";
import type { PredictionInput } from "@/lib/schemas";

export default function Home() {
  const [predictionInput, setPredictionInput] =
    useState<PredictionInput | null>(null);
  const [predictionResult, setPredictionResult] =
    useState<PredictStudentResultsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const onPrediction = async (data: PredictionInput) => {
    setIsLoading(true);
    setPredictionResult(null);
    setPredictionInput(null);

    const result = await handlePrediction(data);

    if (result.success && result.data) {
      setPredictionInput(data);
      setPredictionResult(result.data);
    } else {
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description:
          result.error || "An unexpected error occurred. Please try again.",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col flex-1">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
              Unlock Your Academic Potential
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              ScoreSage uses AI to analyze your academic habits and predict your
              future results. Fill in your details below to get started.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2">
              <PredictionForm
                onPrediction={onPrediction}
                isLoading={isLoading}
              />
            </div>
            <div className="lg:col-span-3">
              <PredictionResult
                result={predictionResult}
                input={predictionInput}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      </main>
      <footer className="py-6 border-t">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ScoreSage. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
