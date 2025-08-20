"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  data: FAQItem[];
  title?: string;
  className?: string;
}

export function FAQ({ data, title = "Perguntas Frequentes (FAQ)", className = "" }: FAQProps) {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <Card className={`max-w-4xl mx-auto shadow-lg rounded-xl ${className}`}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary text-center">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0">
              <button
                className="flex justify-between items-center w-full py-4 text-left font-semibold text-primary focus:outline-none hover:text-accent transition-colors"
                onClick={() => toggleFaq(index)}
              >
                <span className="text-lg">{item.q}</span>
                <motion.div
                  animate={{ rotate: faqOpen === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-accent" />
                </motion.div>
              </button>
              <AnimatePresence>
                {faqOpen === index && (
                  <motion.div
                    key="content"
                    initial={{ 
                      opacity: 0, 
                      y: -20,
                      height: 0 
                    }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                      height: "auto" 
                    }}
                    exit={{ 
                      opacity: 0, 
                      y: -10,
                      height: 0 
                    }}
                    transition={{ 
                      duration: 0.4,
                      ease: "easeOut"
                    }}
                    className="overflow-hidden"
                  >
                    <motion.div 
                      className="pb-4 text-secondary"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ 
                        delay: 0.1,
                        duration: 0.3 
                      }}
                    >
                      <p className="text-base leading-relaxed">{item.a}</p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
