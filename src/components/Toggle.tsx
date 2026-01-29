import React, { Fragment } from "react";
import { Separator } from "@radix-ui/react-separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";

interface Props {
  defaultPage?: { title: string; link: string };
  Pages?: Array<{ title: string; link?: string }>;
}
const Toggle: React.FC<Props> = () => {
  return (
    <>
      <header className="pl-4 border-b border-grey-40 px-4 bg-[#efc368] select-none fixed top-0 w-full flex justify-between items-center overflow-hidden z-50">
        <div className="flex h-16 items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="horizontal" className="mr-2 h-4" />
        </div>
      </header>
    </>
  );
};

export default Toggle;
