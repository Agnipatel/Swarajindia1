"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Input } from "./ui/input";
import Image from "next/image";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { useAppDispatch, useAppSelector } from "@/store/store";
import Toggle from "./Toggle";
// import { handleLogout } from "@/store/slice/AdminSlice";
import { handleLogout } from "@/store/slice/LogoutSlice";

import {
  Contact,
  GlobeLock,
  Home,
  LogOut,
  LucideIcon,
  MessagesSquare,
  NotepadTextDashed,
  User,
} from "lucide-react";

interface MenuType {
  url: string;
  icon: LucideIcon;
  title: string;
}

export function AppSidebar() {
  // Menu items.
  const items: MenuType[] = [
    {
      title: "Contact List",
      url: "/admin/contact",
      icon: Contact,
    },
    {
      title: "Enquiry List",
      url: "/admin/enquiry",
      icon: MessagesSquare,
    },
    {
      title: "Terms & Conditions",
      url: "/admin/terms",
      icon: NotepadTextDashed,
    },
    {
      title: "Privacy Policy",
      url: "/admin/privacy-policy",
      icon: GlobeLock,
    },
  ].filter(Boolean) as MenuType[];

  const [menuitems, setMenuitems] = useState<MenuType[]>(items);
  const [searchItem, setSearchItem] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };


   const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  const handleLogoutUser = async () => {
    // try {
    //   await dispatch(handleLogout()).unwrap();
    //   router.push("/login");
    // } catch (error: any) {
    //   if (error.message) {
    //     toast.error(error.message);
    //   } else {
    //     toast.error("Something Went Wrong!");
    //   }
    // }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !(menuRef.current as HTMLElement).contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <>
      <Sidebar collapsible="icon" className="select-none">
        <div className="w-full bg-[#214842]">
          <div className="flex flex-col gap-y-2 bg-[#efc368] h-[64px]">
            <div className="w-full flex justify-center items-center">
              <div className="w-40 p-3">
                <Link href="/admin/dashboard">
                  <Image
                    src="/img/logo_main.png"
                    alt="Logo"
                    width={500}
                    height={100}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <SidebarContent className="bg-[#214842] border-r border-r-gray-40">
          <SidebarGroup>
            <SidebarGroupContent className="h-full flex flex-col">
              <SidebarMenu className="overflow-y-auto overflow-x-hidden">
                {menuitems.map((item: any) => (
                  <SidebarMenuItem key={item.title} className="my-1">
                    <SidebarMenuButton
                      className={`py-5 font-semibold text-lg text-white hover:text-[#214842] hover:bg-white ${
                        item.link === "/dashboard"
                          ? pathname === item.link
                            ? "bg-[#efc368] text-[#214842]" // Active class for exact match
                            : "hover:bg-[#efc368] hover:text-[#214842]" // Hover state
                          : pathname.startsWith(item.link + "/") ||
                            pathname === item.link
                          ? "bg-white text-[#214842]" // Active class for other items
                          : "hover:bg-[#efc368] hover:[#214842]"
                      }`}
                      asChild
                    >
                      <Link href={item.url} className="flex gap-x-4">
                        <item.icon className={`w-10`} />
                        <span className="text-sm font-semibold">
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <div className="top-0 z-50">
        <Toggle />
      </div>
      <div className="fixed top-3 right-5 z-50" ref={menuRef}>
        {/* Profile Image (Click to Toggle Menu) */}
        <img
          className="w-12 h-12 object-cover rounded-full border bg-white border-[#efc368] cursor-pointer"
          src={`/profile-icon.png`}
          alt="Profile"
          onClick={toggleMenu}
        />

        {/* Dropdown Menu (Visible when isOpen is true) */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg border border-gray-200">
            <ul className="py-2 text-gray-700">
                <Button
                  variant={"link"}
                  className="px-4 w-full py-2 hover:bg-blue-900 hover:text-white cursor-pointer flex items-center justify-start text-sm"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 mr-3" /> Logout
                </Button>
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
