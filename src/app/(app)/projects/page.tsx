import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { improvementProjects } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import { ProjectCard } from "./components/project-card";

// A placeholder for the project form component
const ProjectForm = () => <p>Project form will be here.</p>;

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Improvement Projects
        </h2>
        <Dialog>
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
            {/* Project form will be integrated here */}
            <div className="py-8 text-center text-muted-foreground">
              Project creation form coming soon.
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {improvementProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
