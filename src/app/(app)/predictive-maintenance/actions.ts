"use server";
import { generatePredictiveMaintenanceAlerts } from "@/ai/flows/generate-predictive-maintenance-alerts";

export type FormState = {
  message: string;
  alert?: string;
};

export async function getPrediction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const historicalData = formData.get("historicalData") as string;

  if (!historicalData || historicalData.trim().length < 50) {
    return {
      message: "Please provide more detailed historical data for an accurate prediction.",
    };
  }

  try {
    const result = await generatePredictiveMaintenanceAlerts({
      historicalDowntimeData: historicalData,
    });
    return {
      message: "Prediction generated successfully.",
      alert: result.alert,
    };
  } catch (e) {
    console.error(e);
    return {
      message: "Failed to generate prediction. Please try again later.",
    };
  }
}
