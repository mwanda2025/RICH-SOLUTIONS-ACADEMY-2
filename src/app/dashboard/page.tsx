"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from "@/hooks/use-auth";
import { AlertCircle, ArrowRight, Calendar, Download, FileText, HelpCircle, Link as LinkIcon, Loader2, MessageSquare, Users, Video } from "lucide-react";
import { dashboardData } from '@/lib/data';
import Link from 'next/link';

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const [hasTakenTest, setHasTakenTest] = useState(true); // Simulação, idealmente viria do seu backend/DB

    // Simula a verificação do teste de nível.
    useEffect(() => {
        if (user) {
            // Lógica para verificar se o usuário já fez o teste
            // Ex: const userTestData = await fetchUserTestData(user.uid);
            // setHasTakenTest(!!userTestData.level);
            setHasTakenTest(false); // Forçando para exibir o alerta para fins de demonstração
        }
    }, [user]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        )
    }

    if (!user) {
        // Idealmente, a rota seria protegida e o usuário redirecionado,
        // mas como fallback, mostramos uma mensagem.
        return (
             <div className="text-center">
                <p>Você precisa estar logado para ver o dashboard.</p>
                <Button asChild className="mt-4">
                    <Link href="/login">Ir para o Login</Link>
                </Button>
            </div>
        )
    }
    
    return (
        <div className="flex flex-col gap-8 animate-in fade-in duration-500">
            <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold text-primary">
                    Parabéns, {user.displayName || "Aluno"}!
                </h1>
                <p className="text-lg text-secondary">
                    Você agora faz parte da Rich Solutions Academy.
                </p>
            </div>

            {!hasTakenTest && (
                <Alert variant="destructive" className="border-yellow-500 text-yellow-700 [&>svg]:text-yellow-500">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Ação Necessária!</AlertTitle>
                    <AlertDescription className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                        <span>Parece que você ainda não fez seu teste de nível. Faça agora para personalizar sua experiência.</span>
                        <Button asChild variant="outline" className="mt-2 sm:mt-0">
                            <Link href="/level-test">Fazer Teste de Nível <ArrowRight className="ml-2 h-4 w-4"/></Link>
                        </Button>
                    </AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Card de Informações do Aluno */}
                <Card className="col-span-1 lg:col-span-1 shadow-lg">
                    <CardHeader>
                        <CardTitle>Suas Informações</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                       <p><strong>Nome:</strong> {user.displayName}</p>
                       <p><strong>Email:</strong> {user.email}</p>
                       <p><strong>Plano:</strong> {dashboardData.studentInfo.plan}</p>
                       <p><strong>Nível:</strong> {hasTakenTest ? dashboardData.studentInfo.level : "Aguardando Teste"}</p>
                       <p><strong>Início:</strong> {dashboardData.studentInfo.startDate}</p>
                    </CardContent>
                </Card>

                {/* Card de Acesso Rápido */}
                 <Card className="col-span-1 lg:col-span-2 shadow-lg">
                    <CardHeader>
                        <CardTitle>Acesso Rápido</CardTitle>
                        <CardDescription>Links importantes para seu curso.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                       <Link href={dashboardData.quickLinks.schedule} target="_blank" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-center">
                           <Download className="h-8 w-8 text-accent mb-2"/>
                           <span className="text-sm font-medium">Cronograma</span>
                       </Link>
                       <Link href={dashboardData.quickLinks.whatsapp} target="_blank" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-center">
                           <Users className="h-8 w-8 text-accent mb-2"/>
                           <span className="text-sm font-medium">Grupo da Turma</span>
                       </Link>
                       <Link href={dashboardData.quickLinks.liveClasses} target="_blank" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-center">
                           <Video className="h-8 w-8 text-accent mb-2"/>
                           <span className="text-sm font-medium">Aulas ao Vivo</span>
                       </Link>
                    </CardContent>
                </Card>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Card de Materiais de Apoio */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Materiais de Apoio</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {dashboardData.supportMaterials.map(material => (
                             <Link key={material.title} href={material.link} target="_blank" className="flex items-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg justify-between">
                                <div className="flex items-center">
                                    <FileText className="h-5 w-5 mr-3 text-primary"/>
                                    <span>{material.title}</span>
                                </div>
                                <Download className="h-5 w-5 text-secondary"/>
                            </Link>
                        ))}
                    </CardContent>
                </Card>

                 {/* Card de Suporte */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Suporte</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-secondary">Precisa de ajuda? Entre em contato conosco.</p>
                        <Button className="w-full" asChild>
                            <Link href="/contact">
                                <HelpCircle className="mr-2 h-4 w-4" /> Enviar Mensagem
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
                {/* Histórico de Pagamentos */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Histórico de Pagamentos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                           {dashboardData.paymentHistory.map(payment => (
                               <li key={payment.id} className="flex justify-between items-center p-3 rounded-lg"
                                   style={{ backgroundColor: payment.status === 'Pendente' ? '#fffbe6' : '#f0fdf4' }}>
                                   <div>
                                       <p className="font-semibold">{payment.month}</p>
                                       <p className="text-sm text-gray-500">Vencimento: {payment.dueDate}</p>
                                   </div>
                                   <div className={`text-sm font-bold py-1 px-3 rounded-full ${
                                       payment.status === 'Pendente' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'
                                   }`}>
                                       {payment.status}
                                   </div>
                               </li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
