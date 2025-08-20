"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { auth } from "@/lib/firebase";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

function GoogleSignInButton() {
    const { toast } = useToast();
    const handleSignIn = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            toast({
                title: "Login bem-sucedido!",
                description: "Você foi autenticado com sucesso.",
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Erro no Login",
                description: error.message,
            });
        }
    };

    return (
        <Button onClick={handleSignIn} variant="outline" className="w-full">
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 177.2 56.4l-72.3 67.7C324.7 90.6 289.4 76 248 76c-71.7 0-130 58.3-130 130s58.3 130 130 130c79.1 0 119.4-56.2 125-92.8H248v-85.3h236.1c2.3 12.7 3.9 26.4 3.9 40.2z"></path></svg>
            Entrar com Google
        </Button>
    );
}

export default function LoginPage() {
    const { user, loading } = useAuth();
    const { toast } = useToast();

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            toast({
                title: "Logout bem-sucedido",
                description: "Você saiu da sua conta.",
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Erro no Logout",
                description: error.message,
            });
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[calc(100vh-10rem)]">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        )
    }

    if (user) {
        return (
            <div className="py-12 px-4 flex items-center justify-center animate-in fade-in duration-500 min-h-[calc(100vh-10rem)]">
                <Card className="w-full max-w-md mx-auto shadow-xl rounded-2xl border text-center">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold text-primary">Bem-vindo(a)!</CardTitle>
                        <CardDescription>Você já está autenticado.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg">Olá, {user.displayName || user.email}!</p>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleSignOut} className="w-full bg-accent text-primary font-bold py-3 text-lg rounded-full shadow-lg hover:bg-yellow-400 transition-colors">
                            Sair
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    return (
        <div className="py-12 px-4 flex items-center justify-center animate-in fade-in duration-500 min-h-[calc(100vh-10rem)]">
            <Card className="w-full max-w-md mx-auto shadow-xl rounded-2xl border">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold text-primary">Login</CardTitle>
                    <CardDescription>Acesse sua conta para continuar</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <GoogleSignInButton />
                     <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                            Ou continue com
                            </span>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input type="email" id="email" placeholder="seu@email.com" required className="bg-white" disabled />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Senha</Label>
                        <Input type="password" id="password" placeholder="********" required className="bg-white" disabled />
                    </div>
                    <Button type="submit" className="w-full bg-accent text-primary font-bold py-3 text-lg rounded-full shadow-lg hover:bg-yellow-400 transition-colors" disabled>
                        Entrar com Email
                    </Button>
                </CardContent>
                <CardFooter className="flex justify-center">
                    <Button variant="link" className="text-secondary" disabled>
                        Não tem uma conta? Crie uma
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
