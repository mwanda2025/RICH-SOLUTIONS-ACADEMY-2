import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-500">
      <div className="container mx-auto">
        <Card className="max-w-4xl mx-auto overflow-hidden shadow-xl rounded-2xl border">
          <CardHeader className="bg-primary text-primary-foreground p-8">
            <CardTitle className="text-4xl font-extrabold text-center text-accent">Sobre Nós</CardTitle>
          </CardHeader>
          <CardContent className="p-8 md:p-12 text-lg text-secondary space-y-6">
            <p>
              Bem-vindo à Rich Solutions Academy! Somos uma instituição dedicada ao ensino de inglês de alta qualidade. Nossa missão é proporcionar aos nossos alunos as ferramentas necessárias para que se tornem fluentes e confiantes no idioma.
            </p>
            <p>
              Nossa equipe de professores é altamente qualificada e apaixonada por ensinar. Utilizamos metodologias modernas e interativas para garantir que o aprendizado seja dinâmico e eficaz, adaptando-se às necessidades individuais de cada aluno.
            </p>
            <p>
              Acreditamos que o inglês é uma porta de entrada para novas oportunidades, seja no mundo profissional, acadêmico ou em viagens. Junte-se a nós e descubra um novo mundo de possibilidades!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
