"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { levelTestQuestions, faqData } from "@/lib/data";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock, LineChart, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getPersonalizedRecommendation } from "../actions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { PersonalizedCourseRecommendationsOutput } from "@/ai/flows/personalized-course-recommendations";
import { FAQ } from "@/components/faq";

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
            <FAQ data={faqData} className="mt-12" />
        </div>
    );

    const renderTest = () => (
        <div className="container mx-auto py-12 px-4">
            <Card className="max-w-4xl mx-auto shadow-xl rounded-2xl">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-2xl font-bold text-primary">Questão {currentQuestionIndex + 1} de {levelTestQuestions.length}</CardTitle>
                        <div className="text-sm text-secondary">
                            {Object.keys(answers).length} de {levelTestQuestions.length} respondidas
                        </div>
                    </div>
                    <Progress value={(Object.keys(answers).length / levelTestQuestions.length) * 100} className="w-full" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-lg font-semibold text-primary">
                        {levelTestQuestions[currentQuestionIndex].question}
                    </div>
                    <RadioGroup value={answers[currentQuestionIndex]?.toString()} onValueChange={(value) => handleAnswer(parseInt(value))}>
                        {levelTestQuestions[currentQuestionIndex].options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center space-x-2">
                                <RadioGroupItem value={optionIndex.toString()} id={`option-${optionIndex}`} />
                                <Label htmlFor={`option-${optionIndex}`} className="text-base cursor-pointer">
                                    {option}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button 
                        onClick={handlePreviousQuestion} 
                        disabled={currentQuestionIndex === 0}
                        variant="outline"
                    >
                        Anterior
                    </Button>
                    {currentQuestionIndex === levelTestQuestions.length - 1 ? (
                        <Button onClick={handleSubmit} className="bg-accent text-primary">
                            Finalizar Teste
                        </Button>
                    ) : (
                        <Button onClick={handleNextQuestion} className="bg-accent text-primary">
                            Próxima
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );

    const renderResult = () => (
        <div className="container mx-auto py-12 px-4">
            <Card className="max-w-4xl mx-auto text-center shadow-xl rounded-2xl">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-primary">Resultado do Teste</CardTitle>
                    <CardDescription className="text-lg text-secondary">
                        Sua pontuação e nível de inglês
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="text-center">
                        <div className="text-6xl font-bold text-accent mb-2">{score}</div>
                        <div className="text-xl text-secondary">de {levelTestQuestions.length} pontos</div>
                    </div>
                    <div className="text-center">
                        <div className={`text-2xl font-bold ${getLevelColor(getLevel(score))}`}>
                            Nível: {getLevel(score)}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <Label htmlFor="learning-preference" className="text-lg font-semibold text-primary">
                            Qual sua preferência de aprendizado?
                        </Label>
                        <Select value={learningPreference} onValueChange={setLearningPreference}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione uma opção" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Online">Online (via Zoom)</SelectItem>
                                <SelectItem value="Presencial">Presencial</SelectItem>
                                <SelectItem value="Ao Domicílio">Ao Domicílio</SelectItem>
                                <SelectItem value="Inglês para Empresas">Inglês para Empresas</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button 
                            onClick={handleGetRecommendation} 
                            disabled={!learningPreference || isLoadingRecommendation}
                            className="w-full bg-accent text-primary"
                        >
                            {isLoadingRecommendation ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Gerando recomendação...
                                </>
                            ) : (
                                <>
                                    <Send className="mr-2 h-4 w-4" />
                                    Obter Recomendação Personalizada
                                </>
                            )}
                        </Button>
                    </div>
                    {recommendation && (
                        <Card className="bg-gray-50">
                            <CardContent className="pt-6">
                                <h3 className="text-xl font-bold text-primary mb-2">
                                    {recommendation.recommendedCourse}
                                </h3>
                                <p className="text-secondary">{recommendation.reason}</p>
                            </CardContent>
                        </Card>
                    )}
                </CardContent>
                <CardFooter className="flex justify-center">
                    <Button onClick={() => {
                        setTestStarted(false);
                        setShowResult(false);
                        setCurrentQuestionIndex(0);
                        setAnswers({});
                        setScore(0);
                        setLearningPreference("");
                        setRecommendation(null);
                    }} variant="outline">
                        Fazer Teste Novamente
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );

    if (showResult) return renderResult();
    if (testStarted) return renderTest();
    return renderIntro();
}
