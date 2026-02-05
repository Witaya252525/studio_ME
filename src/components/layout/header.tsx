"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "./user-nav";
import { usePathname } from "next/navigation";

function getTitleFromPath(path: string) {
  const pathName = path.split("/").filter(Boolean).pop() || "Dashboard";
  return pathName.charAt(0).toUpperCase() + pathName.slice(1).replace("-", " ");
}

export function Header() {
  const pathname = usePathname();
  const title = getTitleFromPath(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex w-full items-center justify-between">
        <h1 className="text-xl font-semibold md:text-2xl">{title}</h1>
        <UserNav />
      </div>
    </header>
  );
}
