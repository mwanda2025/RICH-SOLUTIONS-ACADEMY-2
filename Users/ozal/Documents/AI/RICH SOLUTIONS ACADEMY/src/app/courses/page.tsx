import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
import { coursesData } from "@/lib/data";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CoursesPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-500">
      <div className="container mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Nossos Cursos de Inglês</h1>
            <p className="text-lg md:text-xl text-secondary max-w-3xl mx-auto">
              Explore nossos cursos e encontre a modalidade perfeita para o seu estilo de aprendizado. Seja qual for o seu objetivo, temos a solução ideal para você.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <Card key={course.title} className="rounded-2xl shadow-xl border overflow-hidden flex flex-col transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
              <div className="relative w-full h-48">
                <Image 
                  src={course.imageUrl} 
                  alt={`Imagem ilustrativa do ${course.title}`} 
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={course.aiHint}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary">{course.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <p className="text-secondary text-sm mb-4 flex-grow">{course.description}</p>
                <ul className="space-y-2 text-sm text-gray-600 mb-6">
                  {course.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start">
                      <Check className="w-4 h-4 mr-2 text-green-500 mt-1 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-auto w-full bg-accent text-primary font-bold py-3 rounded-full shadow-lg hover:bg-yellow-400 transition-colors">
                  <Link href="/pricing">Inscreva-se</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 py-12 px-8 bg-primary rounded-3xl text-white text-center">
            <h2 className="text-4xl font-extrabold mb-4">Pronto para começar sua jornada no inglês?</h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">Temos um plano perfeito para você!</p>
            <Button asChild size="lg" className="bg-accent text-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-400 transition-colors text-lg">
                <Link href="/pricing">Ver Planos</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
