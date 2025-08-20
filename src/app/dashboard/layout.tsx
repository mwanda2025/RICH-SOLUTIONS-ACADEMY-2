import { Sidebar, SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Home, Book, Calendar, HelpCircle, Settings, User } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AuthProvider } from "@/hooks/use-auth";

const sidebarNavLinks = [
    { href: '/dashboard', label: 'Início', icon: Home },
    { href: '/dashboard/my-course', label: 'Meu Curso', icon: Book },
    { href: '/dashboard/calendar', label: 'Calendário', icon: Calendar },
    { href: '/dashboard/support', label: 'Suporte', icon: HelpCircle },
    { href: '/dashboard/settings', label: 'Configurações', icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
       <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow pt-16">
            <SidebarProvider>
                <div className="flex">
                    <Sidebar className="border-r" side="left">
                        <div className="flex flex-col h-full">
                            <SidebarMenu className="p-2">
                                {sidebarNavLinks.map(link => (
                                    <SidebarMenuItem key={link.href}>
                                        <Link href={link.href} passHref>
                                            <SidebarMenuButton>
                                                <link.icon className="h-5 w-5" />
                                                <span>{link.label}</span>
                                            </SidebarMenuButton>
                                        </Link>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </div>
                    </Sidebar>
                    <div className="flex-1">
                         <div className="p-4 md:p-8">
                            <SidebarTrigger className="md:hidden mb-4" />
                            {children}
                        </div>
                    </div>
                </div>
            </SidebarProvider>
          </main>
          <Footer />
        </div>
    </AuthProvider>
  );
}
