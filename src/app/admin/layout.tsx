"use client";
import { AppSidebar } from "@/components/AppSidebar";
import { useRouter } from "next/navigation";
import secureLocalStorage from "react-secure-storage";
import { Api } from "@/lib/axios";
import { toast } from "react-toastify";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <div className="w-full">
          <SidebarInset>
            <div className="min-h-screen select-none">{children}</div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
}
