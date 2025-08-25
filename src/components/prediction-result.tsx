"use client";

import type { PredictStudentResultsOutput } from "@/ai/flows/predict-student-results";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { PredictionInput } from "@/lib/schemas";
import { Lightbulb, Target, TrendingUp } from "lucide-react";
import type { ChartConfig } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts";
import { ChartContainer } from "@/components/ui/chart";

type PredictionResultProps = {
  result: PredictStudentResultsOutput | null;
  input: PredictionInput | null;
  isLoading: boolean;
};

const chartConfig = {
  value: {
    label: "Value",
  },
  attendance: {
    label: "Attendance",
    color: "hsl(var(--chart-1))",
  },
  grades: {
    label: "Grades",
    color: "hsl(var(--chart-2))",
  },
  studyHours: {
    label: "Study Hours",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export function PredictionResult({
  result,
  input,
  isLoading,
}: PredictionResultProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-16 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-16 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!result || !input) {
    return (
      <Card className="flex flex-col items-center justify-center min-h-[400px] text-center p-8">
        <div className="p-4 bg-primary/10 rounded-full mb-4">
          <Lightbulb className="w-10 h-10 text-primary" />
        </div>
        <CardTitle className="font-headline mb-2">
          Your AI Insights Await
        </CardTitle>
        <CardDescription>
          Your predicted results and personalized advice will appear here once
          you submit your data.
        </CardDescription>
      </Card>
    );
  }

  const chartData = [
    { name: "Attendance", value: input.attendance, label: `${input.attendance}%` },
    { name: "Grades", value: input.grades, label: `${input.grades}%` },
    { name: "Study Hours", value: input.studyHours, label: `${input.studyHours} hrs` },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-md">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="font-headline">Prediction Analysis</CardTitle>
        </div>
        <CardDescription>
          Here is the AI-powered analysis based on the data you provided.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div>
          <h3 className="font-headline text-lg font-semibold flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            Predicted Result
          </h3>
          <p className="text-muted-foreground">{result.predictedResult}</p>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold flex items-center gap-2 mb-2">
            <Lightbulb className="w-5 h-5 text-accent" />
            Areas for Improvement
          </h3>
          <p className="text-muted-foreground">{result.areasForImprovement}</p>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold flex items-center gap-2 mb-4">
            Data Snapshot
          </h3>
          <ChartContainer config={chartConfig} className="min-h-[150px] w-full">
            <BarChart
              accessibilityLayer
              data={chartData}
              layout="vertical"
              margin={{ left: 10, right: 40 }}
            >
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="name"
                type="category"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                className="font-medium"
              />
              <XAxis dataKey="value" type="number" hide />
              <Bar dataKey="value" layout="vertical" radius={5} barSize={25}>
                 {(chartData).map((entry, index) => (
                    <cell key={`cell-${index}`} fill={chartConfig[entry.name.toLowerCase().replace(' ', '') as keyof typeof chartConfig]?.color} />
                  ))}
                <LabelList dataKey="label" position="right" offset={8} className="fill-foreground font-semibold" fontSize={12} />
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
