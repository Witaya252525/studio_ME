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
import { Input } from "@/components/ui/input";

export default function ProjectsPage() {
  const [projects, setProjects] =
    React.useState<ImprovementProject[]>(initialProjects);
  const [isCreateDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [machineFilter, setMachineFilter] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const projectsPerPage = 20;

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter((p) => p.id !== projectId));
  };

  const handleAddProject = (values: z.infer<typeof formSchema>) => {
    const { picturesBefore, picturesAfter, ...otherValues } = values;
    const newProject: ImprovementProject = {
      id: `PROJ${Date.now()}`,
      ...otherValues,
      progress: [],
      picturesBefore: [
        'https://picsum.photos/seed/new-proj-before-1/600/400',
        'https://picsum.photos/seed/new-proj-before-2/600/400',
        'https://picsum.photos/seed/new-proj-before-3/600/400',
        'https://picsum.photos/seed/new-proj-before-4/600/400',
      ],
      picturesAfter: [
        'https://picsum.photos/seed/new-proj-after-1/600/400',
        'https://picsum.photos/seed/new-proj-after-2/600/400',
        'https://picsum.photos/seed/new-proj-after-3/600/400',
        'https://picsum.photos/seed/new-proj-after-4/600/400',
      ],
    };
    setProjects([newProject, ...projects]);
    setCreateDialogOpen(false);
    setCurrentPage(1);
  };

  const handleEditProject = (updatedProject: ImprovementProject) => {
    setProjects(
      projects.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMachineFilter(e.target.value);
    setCurrentPage(1);
  };

  const filteredProjects = projects.filter((project) =>
    project.machineName.toLowerCase().includes(machineFilter.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Improvement Projects
        </h2>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Filter by machine..."
            value={machineFilter}
            onChange={handleFilterChange}
            className="w-full md:w-64"
          />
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
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {currentProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={handleDeleteProject}
            onEdit={handleEditProject}
          />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
