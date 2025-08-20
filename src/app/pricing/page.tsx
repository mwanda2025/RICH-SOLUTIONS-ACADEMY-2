"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingData } from "@/lib/data";
import { Check, Clock, Calendar, DollarSign, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function PricingPage() {
    const allModalities = [...new Set(pricingData.flatMap(c => c.modalities))];
    const [selectedModality, setSelectedModality] = useState("Todos");

    const filteredCourses = pricingData.filter(course =>
        selectedModality === "Todos" || course.modalities.includes(selectedModality)
    );

    return (
        <div className="py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-500">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-2">Planos e Preços</h1>
                    <p className="text-lg md:text-xl text-secondary max-w-3xl mx-auto">
                        Oferecemos diferentes modalidades e valores acessíveis para atender a diversas necessidades, seja online, presencial, ao domicílio, ou para fins específicos.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button
                        onClick={() => setSelectedModality("Todos")}
                        className={cn(
                            'px-6 py-2 rounded-full font-semibold transition-all duration-300',
                            selectedModality === "Todos" ? 'bg-primary text-white shadow-lg' : 'bg-card text-secondary hover:bg-gray-200 border'
                        )}
                    >
                        Todos
                    </button>
                    {allModalities.map((modality) => (
                        <button
                            key={modality}
                            onClick={() => setSelectedModality(modality)}
                            className={cn(
                                'px-6 py-2 rounded-full font-semibold transition-all duration-300',
                                selectedModality === modality ? 'bg-primary text-white shadow-lg' : 'bg-card text-secondary hover:bg-gray-200 border'
                            )}
                        >
                            {modality}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <Card key={course.name} className="rounded-3xl shadow-xl p-8 flex flex-col justify-between border transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                            <div>
                                <CardHeader className="p-0 mb-4">
                                    <CardTitle className="text-2xl font-bold text-primary">{course.name}</CardTitle>
                                    <CardDescription className="pt-2">{course.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="p-0">
                                    {course.details ? (
                                        <div className="space-y-4">
                                            {course.details.map((detail) => (
                                                <div key={detail.modalidade} className="bg-gray-100 p-4 rounded-xl border">
                                                    <p className="font-semibold text-lg text-primary mb-1">{detail.modalidade}</p>
                                                    <p className="text-accent text-xl font-bold mb-2">{detail.mensalidade}</p>
                                                    <ul className="text-sm text-gray-600 space-y-1">
                                                        <li className="flex items-center"><Clock className="w-4 h-4 mr-2" /> Duração: {detail.duration}</li>
                                                        <li className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> Carga Horária: {detail.carga}</li>
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div>
                                                <p className="font-semibold text-lg text-primary mb-1">Mensalidade</p>
                                                <p className="text-accent text-3xl font-extrabold">{course.mensalidade}</p>
                                            </div>
                                            <ul className="text-sm text-gray-600 space-y-2">
                                                <li className="flex items-center"><Tag className="w-4 h-4 mr-2 text-blue-500" /> {course.modalities.join(', ')}</li>
                                                <li className="flex items-center"><Clock className="w-4 h-4 mr-2 text-blue-500" /> {course.duration}</li>
                                                <li className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-blue-500" /> {course.horarios}</li>
                                                <li className="flex items-center"><DollarSign className="w-4 h-4 mr-2 text-blue-500" /> {course.taxa || 'Não aplicável'}</li>
                                            </ul>
                                        </div>
                                    )}

                                    <div className="mt-6">
                                        <h4 className="text-md font-semibold text-primary mb-2">Benefícios Inclusos:</h4>
                                        <ul className="text-sm text-gray-600 space-y-1">
                                            {course.benefits.map((benefit) => (
                                                <li key={benefit} className="flex items-center">
                                                    <Check className="w-4 h-4 mr-2 text-green-500 flex-shrink-0"/> {benefit}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </CardContent>
                            </div>
                            <Button asChild className="w-full mt-8 bg-accent text-primary font-bold py-3 rounded-full shadow-lg hover:bg-yellow-400 transition-colors">
                                <Link href="/login">Inscrever-se</Link>
                            </Button>
                        </Card>
                    ))}
                </div>

                 <div className="mt-20 text-center">
                    <h3 className="text-3xl font-bold text-primary mb-4">Escolha o seu plano e comece a aprender inglês hoje mesmo!</h3>
                    <Button asChild size="lg" className="bg-accent text-primary font-bold py-4 px-12 rounded-full shadow-lg hover:bg-yellow-400 transition-colors text-xl">
                        <Link href="/login">Inscrever-se Agora</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
