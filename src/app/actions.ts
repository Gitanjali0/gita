"use server";

import {
  predictStudentResults,
  type PredictStudentResultsOutput,
} from "@/ai/flows/predict-student-results";
import { predictionSchema, type PredictionInput } from "@/lib/schemas";

export async function handlePrediction(
  data: PredictionInput
): Promise<{
  success: boolean;
  data?: PredictStudentResultsOutput;
  error?: string;
}> {
  const validatedFields = predictionSchema.safeParse(data);

  if (!validatedFields.success) {
    return { success: false, error: "Invalid input." };
  }

  try {
    const result = await predictStudentResults(validatedFields.data);
    return { success: true, data: result };
  } catch (error) {
    console.error("Prediction flow failed:", error);
    return {
      success: false,
      error: "Failed to get prediction. Please try again later.",
    };
  }
}
