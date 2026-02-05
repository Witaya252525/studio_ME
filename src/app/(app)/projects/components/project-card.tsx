'use client';

import Image from "next/image";
import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ImprovementProject, ProjectStatus } from "@/lib/types";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { ProjectForm, formSchema } from "./project-form";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const statusColorMap: Record<ProjectStatus, string> = {
  "On going": "bg-blue-500",
  "On evaluation": "bg-yellow-500",
  Implement: "bg-green-500",
  "On hold": "bg-gray-500",
  "Design Phase": "bg-purple-500",
};

export function ProjectCard({ 
    project,
    onDelete,
    onEdit
}: { 
    project: ImprovementProject,
    onDelete: (projectId: string) => void;
    onEdit: (project: ImprovementProject) => void;
}) {
  const { toast } = useToast();
  const [editDialogOpen, setEditDialogOpen] = React.useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);

  const handleDelete = () => {
    onDelete(project.id);
    toast({
        title: "Project Deleted",
        description: `Project "${project.machineName}" has been deleted.`,
    });
    setDeleteDialogOpen(false);
  };

  const handleEditFinish = (values: z.infer<typeof formSchema>) => {
    const { picturesBefore, picturesAfter, newProgressUpdate, ...otherValues } = values;
    
    const updatedProgress = [...project.progress];
    if (newProgressUpdate && newProgressUpdate.trim() !== '') {
        // Add new update to the beginning of the array
        updatedProgress.unshift({
            date: new Date().toISOString().split('T')[0],
            details: newProgressUpdate,
        });
    }

    onEdit({ ...project, ...otherValues, progress: updatedProgress });
    setEditDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <Badge variant="secondary">{project.category}</Badge>
            <CardTitle className="mt-2">{project.machineName}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                    <DialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Project
                        </DropdownMenuItem>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-3xl">
                        <DialogHeader>
                            <DialogTitle>Edit Improvement Project</DialogTitle>
                            <DialogDescription>
                                Update the details for your project.
                            </DialogDescription>
                        </DialogHeader>
                        <ProjectForm project={project} onFinish={handleEditFinish} />
                    </DialogContent>
                </Dialog>

                <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                    <AlertDialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive hover:text-destructive-foreground focus:text-destructive-foreground">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Project
                        </DropdownMenuItem>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the project
                            "{project.machineName}".
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
                            Delete
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-2">Pictures</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Before</p>
              <div className="grid grid-cols-2 gap-1">
                {project.picturesBefore.slice(0, 2).map((src, i) => (
                  <div key={i} className="overflow-hidden rounded-md aspect-video">
                    <Image
                      src={src}
                      alt={`Before ${i + 1}`}
                      width={150}
                      height={100}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-150"
                      data-ai-hint="factory machine"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">After</p>
              <div className="grid grid-cols-2 gap-1">
                {project.picturesAfter.slice(0, 2).map((src, i) => (
                  <div key={i} className="overflow-hidden rounded-md aspect-video">
                    <Image
                      src={src}
                      alt={`After ${i + 1}`}
                      width={150}
                      height={100}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-150"
                      data-ai-hint="repaired machine"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Progress Updates</h4>
          {project.progress.length > 0 ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {project.progress.map((update, index) => (
                  <li key={`${update.date}-${index}`}>
                    <span className="font-medium text-foreground">{update.date}:</span> {update.details}
                  </li>
                ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No progress updates yet.</p>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${statusColorMap[project.status]}`}
            ></span>
          <span className="text-sm font-medium">{project.status}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
