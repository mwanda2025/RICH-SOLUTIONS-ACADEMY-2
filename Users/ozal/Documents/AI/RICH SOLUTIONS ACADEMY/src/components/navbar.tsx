
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { BookOpen, Home, LineChart, DollarSign, Users, Phone, LogIn, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const navLinks = [
  { href: '/', label: 'Início', icon: Home },
  { href: '/courses', label: 'Cursos', icon: BookOpen },
  { href: '/level-test', label: 'Teste de Nível', icon: LineChart },
  { href: '/pricing', label: 'Planos', icon: DollarSign },
  { href: '/about', label: 'Sobre Nós', icon: Users },
  { href: '/contact', label: 'Contato', icon: Phone },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, loading } = useAuth();

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const UserMenu = () => {
    if (loading) return null;

    if (user) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL || undefined} alt={user.displayName || user.email || 'User'} />
                <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user.displayName}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
             <DropdownMenuItem asChild>
                <Link href="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sair</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
       <Button asChild className="bg-accent text-primary font-semibold shadow-md hover:bg-yellow-400 transition-colors">
          <Link href="/login"><LogIn className="mr-2 h-5 w-5" />Login</Link>
        </Button>
    )
  }

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-primary text-white shadow-xl">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold font-inter text-accent">
          Rich Solutions Academy
        </Link>
        <div className="hidden md:flex items-center space-x-2">
          {navLinks.map(link => (
            <Link href={link.href} passHref key={link.href}>
              <Button
                variant="ghost"
                className={cn(
                  "justify-start text-base hover:text-accent transition-colors w-full",
                  pathname === link.href ? "text-accent" : "text-white"
                )}
              >
                <link.icon className="mr-2 h-5 w-5" />
                {link.label}
              </Button>
            </Link>
          ))}
        </div>
        <div className="hidden md:block">
          <UserMenu />
        </div>
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs bg-card p-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-accent">Menu</h2>
                    <SheetClose asChild>
                        <Button variant="ghost" size="icon">
                            <X className="h-6 w-6 text-primary" />
                            <span className="sr-only">Fechar menu</span>
                        </Button>
                    </SheetClose>
                </div>
                <div className="flex flex-col space-y-2">
                    {navLinks.map(link => (
                       <SheetClose asChild key={link.href}>
                        <Link href={link.href} passHref>
                          <Button
                            variant="ghost"
                            className={cn(
                              "justify-start text-base hover:text-accent transition-colors w-full",
                               "text-primary hover:text-accent justify-start",
                               pathname === link.href && "text-accent"
                            )}
                          >
                            <link.icon className="mr-2 h-5 w-5" />
                            {link.label}
                          </Button>
                        </Link>
                      </SheetClose>
                    ))}
                    <div className="pt-4">
                      
                         { user ? (
                           <>
                           <SheetClose asChild>
                               <Link href="/dashboard" passHref>
                                <Button className="w-full mb-2 bg-secondary text-white">
                                    <LayoutDashboard className="mr-2 h-5 w-5" />Dashboard
                                </Button>
                                </Link>
                           </SheetClose>
                           <SheetClose asChild>
                            <Button onClick={handleSignOut} className="w-full bg-accent text-primary font-semibold shadow-md hover:bg-yellow-400 transition-colors">
                               <LogOut className="mr-2 h-5 w-5" />Sair
                            </Button>
                            </SheetClose>
                           </>
                          ) : (
                             <SheetClose asChild>
                             <Button asChild className="w-full bg-accent text-primary font-semibold shadow-md hover:bg-yellow-400 transition-colors">
                                <Link href="/login"><LogIn className="mr-2 h-5 w-5" />Login / Registro</Link>
                            </Button>
                            </SheetClose>
                          )
                        }
                      
                    </div>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
