"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, FileCode2, Cpu, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: FileCode2,
    step: "01",
    title: "Source .air",
    description: "Votre programme reste lisible, expression après expression.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Code C",
    description: "Le compilateur vérifie les types et génère du C portable.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Binaire natif",
    description: "Un exécutable rapide, prêt à tourner sur votre machine.",
  },
];

export function ScrollPipeline() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from(".pipeline-step", {
        opacity: 0,
        y: 48,
        stagger: 0.18,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 72%",
          once: true,
        },
      });
      gsap.from(".pipeline-connector", {
        scaleX: 0,
        transformOrigin: "left center",
        stagger: 0.18,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 65%",
          once: true,
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={root} id="compilation" className="bg-slate-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="outline" className="border-slate-700 text-slate-300">
              Compilation native
            </Badge>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
              Du texte à l&apos;exécutable, sans détour.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            Une chaîne de compilation transparente, avec des erreurs qui vous disent exactement où regarder.
          </p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {steps.map((step, index) => (
            <Fragment key={step.title}>
              <div className="pipeline-step rounded-2xl border border-white/10 bg-white/[0.06] p-6">
                <div className="flex items-center justify-between">
                  <step.icon className="size-5 text-sky-400" />
                  <span className="font-mono text-xs text-slate-500">{step.step}</span>
                </div>
                <h3 className="mt-8 text-lg font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="pipeline-connector flex items-center justify-center py-1 text-slate-600 lg:px-1">
                  <ArrowRight className="size-5 rotate-90 lg:rotate-0" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-2 rounded-xl border border-white/10 bg-black/20 px-5 py-4 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          <span className="text-slate-300">$ air build examples/hello.air</span>
          <span className="text-emerald-400">✓ binaire natif généré</span>
        </div>
      </div>
    </section>
  );
}
