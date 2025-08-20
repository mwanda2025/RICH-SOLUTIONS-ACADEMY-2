import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Briefcase, MessageSquare, Monitor, Quote } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative text-center bg-gradient-to-br from-background to-gray-200 text-primary flex flex-col justify-center items-center py-20 px-4 md:py-32">
        <div className="relative z-10 animate-in fade-in duration-700">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            Aprenda inglês de forma <br />
            <span className="text-accent">eficiente e acelerada</span>.
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-secondary">
            Conquiste fluência e abra novas portas para sua carreira e vida pessoal com nossos cursos personalizados.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button asChild size="lg" className="bg-accent text-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-400 transition-colors text-lg">
              <Link href="/courses">Ver Cursos</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white text-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-colors text-lg">
              <Link href="/level-test">Fazer Teste de Nível</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Vantagens/Serviços Section */}
      <section className="py-20 px-8 bg-white text-primary">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-5 duration-500">
              <Monitor className="w-16 h-16 text-accent mb-4" />
              <h2 className="text-2xl font-bold mb-2">Aulas Online</h2>
              <p className="text-secondary max-w-sm">Aprenda no seu próprio ritmo com nossas aulas online interativas, acessíveis de qualquer lugar do mundo.</p>
            </div>
            <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-5 duration-500 delay-150">
              <Briefcase className="w-16 h-16 text-accent mb-4" />
              <h2 className="text-2xl font-bold mb-2">Inglês para Empresas</h2>
              <p className="text-secondary max-w-sm">Treinamento de idiomas personalizado para equipes corporativas, melhorando a comunicação e a produtividade.</p>
            </div>
            <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-5 duration-500 delay-300">
              <MessageSquare className="w-16 h-16 text-accent mb-4" />
              <h2 className="text-2xl font-bold mb-2">Speaking Sessions</h2>
              <p className="text-secondary max-w-sm">Pratique a conversação com professores nativos ou fluentes em sessões ao vivo para aprimorar sua fluência.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-8 bg-gray-100 text-primary">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">O que nossos alunos dizem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 rounded-2xl shadow-lg border border-gray-200 animate-in fade-in duration-700">
              <CardHeader>
                <Quote className="w-10 h-10 text-accent mb-4" />
              </CardHeader>
              <CardContent>
                <p className="text-lg italic mb-4 text-secondary">"Nunca pensei que aprender inglês seria tão fácil! O método é dinâmico e os professores são incríveis. Recomendo a todos!"</p>
              </CardContent>
              <CardFooter className="flex flex-col items-end">
                <p className="text-primary font-semibold">- Maria Silva</p>
                <p className="text-sm text-gray-500">Aluna do nível Beginner</p>
              </CardFooter>
            </Card>
            <Card className="p-8 rounded-2xl shadow-lg border border-gray-200 animate-in fade-in duration-700 delay-150">
              <CardHeader>
                <Quote className="w-10 h-10 text-accent mb-4" />
              </CardHeader>
              <CardContent>
                <p className="text-lg italic mb-4 text-secondary">"Com a Rich Solutions, consegui a fluência que precisava para minha carreira. As aulas de speaking foram o diferencial para mim!"</p>
              </CardContent>
              <CardFooter className="flex flex-col items-end">
                  <p className="text-primary font-semibold">- João Santos</p>
                  <p className="text-sm text-gray-500">Aluno do nível Advanced</p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-8 bg-accent text-primary text-center">
        <div className="animate-in fade-in duration-700">
          <h2 className="text-4xl font-extrabold mb-4">Pronto para começar a sua jornada?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-8">Junte-se a milhares de alunos que já transformaram suas vidas com o inglês.</p>
          <Button asChild size="lg" variant="outline" className="bg-white text-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-colors text-lg">
            <Link href="/login">Inscreva-se Agora</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
