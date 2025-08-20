import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-primary text-gray-300 py-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-2xl font-bold text-accent mb-4">Rich Solutions Academy</h3>
                    <p className="text-sm">Oferecemos cursos de inglês de alta qualidade para impulsionar sua carreira e expandir seus horizontes.</p>
                    <div className="flex space-x-4 mt-4">
                        <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-6 h-6"/></a>
                        <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-6 h-6"/></a>
                        <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-6 h-6"/></a>
                    </div>
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Links Rápidos</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/courses" className="hover:text-white transition-colors">Cursos</Link></li>
                        <li><Link href="/about" className="hover:text-white transition-colors">Sobre Nós</Link></li>
                        <li><Link href="/pricing" className="hover:text-white transition-colors">Planos</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition-colors">Contato</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Cursos</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/courses" className="hover:text-white transition-colors">Inglês para Negócios</Link></li>
                        <li><Link href="/courses" className="hover:text-white transition-colors">Preparatório para TOEFL/IELTS</Link></li>
                        <li><Link href="/courses" className="hover:text-white transition-colors">Inglês para Iniciantes</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Fale Conosco</h4>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-center"><MapPin className="mr-2 h-4 w-4" /> Rua das Flores, 123 - Cidade</li>
                        <li className="flex items-center"><Phone className="mr-2 h-4 w-4" /> (11) 98765-4321</li>
                        <li className="flex items-center"><Mail className="mr-2 h-4 w-4" /> contato@richsolutions.com</li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-sm text-gray-500 mt-8 pt-8 border-t border-gray-700">
                &copy; {new Date().getFullYear()} Rich Solutions Academy. Todos os direitos reservados.
            </div>
        </footer>
    );
}
