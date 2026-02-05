"use client";

import { useFormState, useFormStatus } from "react-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BrainCircuit, Loader, Bot, Wrench, Lightbulb } from "lucide-radix";
import { getPrediction } from "./actions";
import { downtimeIncidents } from "@/lib/data";
import React from "react";

const initialState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <BrainCircuit className="mr-2 h-4 w-4" />
      )}
      Generate Alert
    </Button>
  );
}

export default function PredictiveMaintenancePage() {
  const [state, formAction] = useFormState(getPrediction, initialState);
  const [historicalData, setHistoricalData] = React.useState("");
  
  const loadSampleData = () => {
    const sampleData = downtimeIncidents.map(
        d => `Date: ${d.date}, Line: ${d.lineNumber}, Machine: ${d.machineType}, Cause: ${d.rootCause}`
    ).join('\n');
    setHistoricalData(sampleData);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Predictive Maintenance AI</CardTitle>
          <CardDescription>
            Input historical downtime data to generate a predictive maintenance alert.
            The AI will identify patterns and suggest potential upcoming failures.
          </CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-4">
            <Textarea
              name="historicalData"
              placeholder="e.g., Date: 2024-07-21, Line: 3, Machine: Robotic Arm, Cause: Sensor malfunction..."
              className="min-h-[200px]"
              value={historicalData}
              onChange={(e) => setHistoricalData(e.target.value)}
              required
            />
            {state.message && !state.alert && (
              <p className="text-sm text-destructive">{state.message}</p>
            )}
            <Button type="button" variant="outline" size="sm" onClick={loadSampleData}>Load Sample Data</Button>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Alert</CardTitle>
          <CardDescription>
            The AI's assessment will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          {state.alert ? (
            <Alert className="bg-primary/5">
                <Bot className="h-4 w-4" />
                <AlertTitle className="font-semibold text-primary">Predictive Maintenance Alert</AlertTitle>
                <AlertDescription className="prose prose-sm prose-p:text-foreground/90">
                    {state.alert.split('\n').map((line, i) => {
                        if (line.includes('Probable Causes:')) return <p key={i}><Wrench className="inline-block mr-2 h-4 w-4" /><strong>Probable Causes:</strong>{line.replace('Probable Causes:', '')}</p>
                        if (line.includes('Parts to Replace:')) return <p key={i}><Wrench className="inline-block mr-2 h-4 w-4" /><strong>Parts to Replace:</strong>{line.replace('Parts to Replace:', '')}</p>
                        if (line.includes('Possible Resolutions:')) return <p key={i}><Lightbulb className="inline-block mr-2 h-4 w-4" /><strong>Possible Resolutions:</strong>{line.replace('Possible Resolutions:', '')}</p>
                        return <p key={i}>{line}</p>
                    })}
                </AlertDescription>
            </Alert>
          ) : (
            <div className="text-center text-muted-foreground">
              <Bot className="mx-auto h-12 w-12" />
              <p>Awaiting data to generate an alert.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
