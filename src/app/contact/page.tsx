"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-primary font-bold py-3 text-lg rounded-full shadow-lg hover:bg-yellow-400 transition-colors">
      {pending ? "Enviando..." : "Enviar Mensagem"}
    </Button>
  );
}

export default function ContactPage() {
  const { toast } = useToast();
  const initialState = { message: null, errors: {}, isSuccess: false };
  const [state, dispatch] = useFormState(submitContactForm, initialState);

  useEffect(() => {
    if (state.message) {
      if (state.isSuccess) {
        toast({
          title: "Mensagem Enviada!",
          description: state.message,
        });
        // You might want to reset the form here, which requires a ref
      } else if (state.errors) {
         const errorMessages = Object.values(state.errors).flat().join("\n");
         toast({
           variant: "destructive",
           title: "Erro de Validação",
           description: errorMessages || state.message,
         });
      }
    }
  }, [state, toast]);


  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-500">
      <div className="container mx-auto">
        <Card className="max-w-2xl mx-auto overflow-hidden shadow-xl rounded-2xl border">
          <CardHeader className="bg-primary text-primary-foreground p-8">
            <CardTitle className="text-4xl font-extrabold text-center text-accent">Contato</CardTitle>
          </CardHeader>
          <CardContent className="p-8 md:p-10">
            <p className="text-center text-lg text-secondary mb-8">
              Se você tiver alguma dúvida, preencha o formulário abaixo ou entre em contato pelos nossos canais.
            </p>
            <form action={dispatch} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-secondary">Nome</Label>
                <Input type="text" id="name" name="name" required className="bg-white" />
                {state.errors?.name && <p className="text-destructive text-sm">{state.errors.name[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-secondary">Email</Label>
                <Input type="email" id="email" name="email" required className="bg-white"/>
                 {state.errors?.email && <p className="text-destructive text-sm">{state.errors.email[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-secondary">Mensagem</Label>
                <Textarea id="message" name="message" rows={5} required className="bg-white"/>
                {state.errors?.message && <p className="text-destructive text-sm">{state.errors.message[0]}</p>}
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
