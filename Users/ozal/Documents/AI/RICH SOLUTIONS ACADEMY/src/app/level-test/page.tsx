"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { levelTestQuestions, faqData } from "@/lib/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock, LineChart, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getPersonalizedRecommendation } from "../actions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { PersonalizedCourseRecommendationsOutput } from "@/ai/flows/personalized-course-recommendations";

export default function LevelTestPage() {
    const { toast } = useToast();
    const [testStarted, setTestStarted] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    const [learningPreference, setLearningPreference] = useState("");
    const [recommendation, setRecommendation] = useState<PersonalizedCourseRecommendationsOutput | null>(null);
    const [isLoadingRecommendation, setIsLoadingRecommendation] = useState(false);

    const handleAnswer = (optionIndex: number) => {
        setAnswers({ ...answers, [currentQuestionIndex]: optionIndex });
    };

    const handleNextQuestion = () => {
        if (answers[currentQuestionIndex] === undefined) {
            toast({ variant: "destructive", title: "Atenção", description: "Por favor, selecione uma resposta antes de continuar." });
            return;
        }
        if (currentQuestionIndex < levelTestQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    const handleSubmit = () => {
        if (answers[currentQuestionIndex] === undefined) {
            toast({ variant: "destructive", title: "Atenção", description: "Por favor, selecione uma resposta antes de finalizar." });
            return;
        }
        let calculatedScore = 0;
        levelTestQuestions.forEach((question, index) => {
            if (answers[index] === question.correctAnswerIndex) {
                calculatedScore++;
            }
        });
        setScore(calculatedScore);
        setShowResult(true);
    };

    const getLevel = (finalScore: number) => {
        if (finalScore <= 15) return "Beginner";
        if (finalScore <= 24) return "Elementary";
        if (finalScore <= 39) return "Intermediate";
        return "Advanced";
    };

    const getLevelColor = (level: string) => {
        switch (level) {
            case "Beginner": return "text-gray-500";
            case "Elementary": return "text-blue-500";
            case "Intermediate": return "text-green-500";
            case "Advanced": return "text-yellow-500";
            default: return "text-gray-500";
        }
    };

    const handleGetRecommendation = async () => {
        if (!learningPreference) {
            toast({ variant: "destructive", title: "Atenção", description: "Por favor, selecione uma preferência de aprendizado." });
            return;
        }
        setIsLoadingRecommendation(true);
        setRecommendation(null);
        const level = getLevel(score);
        const result = await getPersonalizedRecommendation(level, learningPreference);
        setRecommendation(result);
        setIsLoadingRecommendation(false);
    };

    const renderIntro = () => (
        <div className="container mx-auto py-12 px-4">
            <Card className="max-w-4xl mx-auto text-center animate-in fade-in duration-500 shadow-xl rounded-2xl">
                <CardHeader>
                    <CardTitle className="text-4xl font-bold text-primary">Descubra Seu Nível de Inglês</CardTitle>
                    <CardDescription className="text-lg text-secondary pt-2">
                        Este teste gratuito e rápido foi projetado para avaliar seu conhecimento atual da língua inglesa e direcioná-lo para o curso ideal em nossa academia.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="flex justify-center items-center flex-wrap gap-x-8 gap-y-4">
                        <div className="flex items-center space-x-2"><CheckCircle size={24} className="text-accent" /><span className="text-primary font-semibold">50 Perguntas</span></div>
                        <div className="flex items-center space-x-2"><Clock size={24} className="text-accent" /><span className="text-primary font-semibold">~25 minutos</span></div>
                        <div className="flex items-center space-x-2"><LineChart size={24} className="text-accent" /><span className="text-primary font-semibold">Resultado Imediato</span></div>
                    </div>
                    <Button onClick={() => setTestStarted(true)} size="lg" className="px-8 py-3 bg-accent text-primary font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition-all transform hover:scale-105">
                        Iniciar Teste Agora
                    </Button>
                </CardContent>
            </Card>
            <FAQ />
        </div>
    );

    const renderTest = () => {
        const currentQuestion = levelTestQuestions[currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / levelTestQuestions.length) * 100;
        return (
            <div className="container mx-auto py-12 px-4">
                <Card className="max-w-3xl mx-auto animate-in fade-in duration-500 shadow-xl rounded-2xl">
                    <CardHeader>
                        <Progress value={progress} className="w-full mb-4" />
                        <CardTitle>Questão {currentQuestionIndex + 1} de {levelTestQuestions.length}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-background p-6 rounded-lg mb-6">
                            <p className="text-lg text-primary font-semibold">{currentQuestion.question}</p>
                        </div>
                        <RadioGroup value={answers[currentQuestionIndex]?.toString()} onValueChange={(val) => handleAnswer(parseInt(val))} className="space-y-4">
                            {currentQuestion.options.map((option, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <RadioGroupItem value={index.toString()} id={`q${currentQuestionIndex}-o${index}`} />
                                    <Label htmlFor={`q${currentQuestionIndex}-o${index}`} className="text-base text-secondary cursor-pointer">{option}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0} variant="outline">Voltar</Button>
                        {currentQuestionIndex < levelTestQuestions.length - 1 ? (
                            <Button onClick={handleNextQuestion}>Próxima Pergunta</Button>
                        ) : (
                            <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">Finalizar Teste</Button>
                        )}
                    </CardFooter>
                </Card>
            </div>
        );
    };

    const renderResult = () => {
        const level = getLevel(score);
        const levelColor = getLevelColor(level);

        return (
            <div className="container mx-auto py-12 px-4">
                <Card className="max-w-4xl mx-auto text-center animate-in fade-in duration-500 shadow-xl rounded-2xl">
                    <CardHeader>
                        <CardTitle className="text-4xl font-bold text-primary">Resultado do Teste</CardTitle>
                        <CardDescription className="text-lg text-secondary pt-2">Parabéns por completar o teste!</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <p className="text-2xl font-semibold text-primary">Sua pontuação final:</p>
                            <p className="text-6xl font-extrabold text-accent">{score} / {levelTestQuestions.length}</p>
                        </div>
                        <div className="my-8 p-6 rounded-lg bg-gray-50 border-2 border-accent">
                            <p className="text-2xl font-semibold text-primary">Seu Nível de Inglês é:</p>
                            <p className={`text-5xl font-bold ${levelColor} mt-2`}>{level}</p>
                        </div>
                        <div className="bg-background p-6 rounded-lg space-y-4">
                            <h3 className="text-2xl font-bold text-primary">Recomendação Personalizada com IA</h3>
                            <p className="text-secondary">Para uma recomendação de curso ainda mais precisa, selecione sua preferência de aprendizado abaixo.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <Select onValueChange={setLearningPreference} value={learningPreference}>
                                    <SelectTrigger className="w-full sm:w-[280px]">
                                        <SelectValue placeholder="Selecione sua preferência" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Online">Online</SelectItem>
                                        <SelectItem value="Presencial">Presencial</SelectItem>
                                        <SelectItem value="Ao Domicilio">Ao Domicílio</SelectItem>
                                        <SelectItem value="Inglês para Empresas">Inglês para Empresas</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Button onClick={handleGetRecommendation} disabled={isLoadingRecommendation}>
                                    {isLoadingRecommendation ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                                    Obter Recomendação
                                </Button>
                            </div>
                            {recommendation && (
                                <Card className="text-left mt-4 animate-in fade-in">
                                    <CardHeader>
                                        <CardTitle className="text-accent">{recommendation.recommendedCourse}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-secondary">{recommendation.reason}</p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    };

    if (showResult) return renderResult();
    if (testStarted) return renderTest();
    return renderIntro();
}

function FAQ() {
    return (
        <Card className="max-w-4xl mx-auto mt-12 animate-in fade-in duration-500 shadow-xl rounded-2xl">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary text-center">Perguntas Frequentes (FAQ)</CardTitle>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {faqData.map((item, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-left font-semibold">{item.q}</AccordionTrigger>
                            <AccordionContent className="text-secondary">{item.a}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}
