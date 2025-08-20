"use server";

import { personalizedCourseRecommendations } from "@/ai/flows/personalized-course-recommendations";
import type { PersonalizedCourseRecommendationsOutput } from "@/ai/flows/personalized-course-recommendations";

export async function getPersonalizedRecommendation(
  levelTestResult: string,
  learningPreferences: string
): Promise<PersonalizedCourseRecommendationsOutput> {
  try {
    const result = await personalizedCourseRecommendations({
      levelTestResult,
      learningPreferences,
    });
    return result;
  } catch (error) {
    console.error("Error getting personalized recommendation:", error);
    // Return a structured error response
    return {
      recommendedCourse: "Erro",
      reason: "Não foi possível obter uma recomendação no momento. Por favor, tente novamente mais tarde."
    };
  }
}
