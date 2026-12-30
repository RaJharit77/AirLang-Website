"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    value: "question-0",
    question: "AirLang remplace-t-il le C ?",
    answer:
      "Non. AirLang se compile en C puis en binaire natif. Le langage apporte une syntaxe plus lisible, tandis que le runtime C reste responsable des services bas niveau.",
  },
  {
    value: "question-1",
    question: "Que signifie “typage progressif” ?",
    answer:
      "Vous pouvez commencer simplement, puis ajouter des annotations lorsque cela aide. AirLang refuse les conversions implicites, comme l’addition directe d’une chaîne et d’un entier.",
  },
  {
    value: "question-2",
    question: "Quels outils sont inclus ?",
    answer:
      "La CLI air fournit run, check, build, emit-c, test, fmt et repl. Vous pouvez ainsi compiler, vérifier, tester et formater sans quitter le terminal.",
  },
  {
    value: "question-3",
    question: "Le compilateur est-il toujours en Python ?",
    answer:
      "Depuis la 2.0, le compilateur principal est écrit en Rust. L’ancien compilateur Python est conservé dans legacy/python/ comme référence historique.",
  },
];

export function Faq() {
  return (
    <Accordion defaultValue={["question-0"]} className="w-full">
      {questions.map((item) => (
        <AccordionItem key={item.value} value={item.value} className="border-border">
          <AccordionTrigger className="py-5 text-base text-foreground hover:no-underline">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-5 leading-7 text-muted-foreground">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
