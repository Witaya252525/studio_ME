import Image from "next/image";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import type { ImprovementProject, ProjectStatus } from "@/lib/types";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

const statusColorMap: Record<ProjectStatus, string> = {
  "On going": "bg-blue-500",
  "On evaluation": "bg-yellow-500",
  Implement: "bg-green-500",
  "On hold": "bg-gray-500",
  "Design Phase": "bg-purple-500",
};

export function ProjectCard({ project }: { project: ImprovementProject }) {
  const lastProgress = project.progress[project.progress.length - 1];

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
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" /> Edit Project
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Project
              </DropdownMenuItem>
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
          <h4 className="text-sm font-semibold mb-2">Latest Update</h4>
          {lastProgress ? (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{lastProgress.date}:</span> {lastProgress.details}
            </p>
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
