"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const formSchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "A valid date is required.",
  }),
  lineNumber: z.coerce
    .number()
    .refine(
      (val) =>
        (val >= 101 && val <= 115) ||
        (val >= 202 && val <= 215) ||
        (val >= 601 && val <= 616),
      {
        message: "Line number must be in ranges 101-115, 202-215, or 601-616.",
      }
    ),
  machineType: z.string().min(1, "Machine type is required."),
  rootCause: z.string().min(1, "Root cause is required."),
  status: z.enum(["Open", "Monitoring", "By-pass", "Closed"]),
  pictureBefore: z.any().optional(),
  pictureAfter: z.any().optional(),
});

interface DowntimeFormProps {
    onFinish?: (values: z.infer<typeof formSchema>) => void;
}

export function DowntimeForm({ onFinish }: DowntimeFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      lineNumber: 101,
      machineType: "",
      rootCause: "",
      status: "Open",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Incident Recorded",
      description: "The new downtime incident has been successfully saved.",
    });
    if (onFinish) {
        onFinish(values);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lineNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Line Number</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="machineType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Machine Type</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Conveyor Belt" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rootCause"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Root Cause</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe the root cause..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="Monitoring">Monitoring</SelectItem>
                  <SelectItem value="By-pass">By-pass</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
            control={form.control}
            name="pictureBefore"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Picture Before</FormLabel>
                <FormControl>
                    <Input type="file" {...form.register("pictureBefore")} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="pictureAfter"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Picture After</FormLabel>
                <FormControl>
                    <Input type="file" {...form.register("pictureAfter")} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit">Save Incident</Button>
        </div>
      </form>
    </Form>
  );
}
