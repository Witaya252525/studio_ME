"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { improvementProjects as initialProjects } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import { ProjectCard } from "./components/project-card";
import { ProjectForm, formSchema } from "./components/project-form";
import type { ImprovementProject } from "@/lib/types";
import { z } from "zod";

export default function ProjectsPage() {
  const [projects, setProjects] =
    React.useState<ImprovementProject[]>(initialProjects);
  const [isCreateDialogOpen, setCreateDialogOpen] = React.useState(false);

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter((p) => p.id !== projectId));
  };

  const handleAddProject = (values: z.infer<typeof formSchema>) => {
    const { picturesBefore, picturesAfter, ...otherValues } = values;
    const newProject: ImprovementProject = {
      id: `PROJ${Date.now()}`,
      ...otherValues,
      progress: [],
      picturesBefore: [],
      picturesAfter: [],
    };
    setProjects([newProject, ...projects]);
    setCreateDialogOpen(false);
  };

  const handleEditProject = (updatedProject: ImprovementProject) => {
    setProjects(
      projects.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Improvement Projects
        </h2>
        <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>Create New Improvement Project</DialogTitle>
              <DialogDescription>
                Detail the plan for machine or process improvement.
              </DialogDescription>
            </DialogHeader>
            <ProjectForm onFinish={handleAddProject} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={handleDeleteProject}
            onEdit={handleEditProject}
          />
        ))}
      </div>
    </div>
  );
}
