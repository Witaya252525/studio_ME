"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import * as React from "react";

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
import { ImprovementProject, ProjectStatus } from "@/lib/types";

const projectStatus: [ProjectStatus, ...ProjectStatus[]] = [
    "Design Phase",
    "On going",
    "On evaluation",
    "On hold",
    "Implement",
];

export const formSchema = z.object({
  machineName: z.string().min(1, "Machine name is required."),
  category: z.string().min(1, "Category is required."),
  description: z.string().min(1, "Description is required."),
  status: z.enum(projectStatus),
  newProgressUpdate: z.string().optional(),
  picturesBefore: z.any().optional(),
  picturesAfter: z.any().optional(),
});

interface ProjectFormProps {
    project?: ImprovementProject;
    onFinish?: (values: z.infer<typeof formSchema>) => void;
}

export function ProjectForm({ project, onFinish }: ProjectFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      machineName: project?.machineName || "",
      category: project?.category || "",
      description: project?.description || "",
      status: project?.status || "Design Phase",
      newProgressUpdate: '',
    },
  });

  React.useEffect(() => {
    form.reset({
      machineName: project?.machineName || "",
      category: project?.category || "",
      description: project?.description || "",
      status: project?.status || "Design Phase",
      newProgressUpdate: "",
    });
  }, [project, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: project ? "Project Updated" : "Project Created",
      description: `The project "${values.machineName}" has been successfully saved.`,
    });
    if (onFinish) {
        onFinish(values);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="machineName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Machine Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Conveyor System - Line 1" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Efficiency Improvement" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe the project..." {...field} />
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
                  {projectStatus.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        {project && (
            <FormField
                control={form.control}
                name="newProgressUpdate"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Add Progress Update</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Add a new update..." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        )}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
            control={form.control}
            name="picturesBefore"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Pictures Before</FormLabel>
                <FormControl>
                    <Input type="file" {...form.register("picturesBefore")} multiple />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="picturesAfter"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Pictures After</FormLabel>
                <FormControl>
                    <Input type="file" {...form.register("picturesAfter")} multiple />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit">{project ? "Save Changes" : "Save Project"}</Button>
        </div>
      </form>
    </Form>
  );
}
