"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const examples = [
  {
    id: "hello",
    label: "Hello",
    level: "Simple",
    filename: "hello.air",
    code: `name = "Monde"
output "Bonjour, {name} !"

for i in 1..4
    output "Itération {i}"
end`,
  },
  {
    id: "blueprint",
    label: "Blueprint",
    level: "Moyen",
    filename: "person.air",
    code: `blueprint Person
    name: String

    fun describe()
        output "Je m'appelle {name}"
    end
end

person = Person.new(name: "Ana")
person.describe()`,
  },
  {
    id: "result",
    label: "Result",
    level: "Moyen",
    filename: "divide.air",
    code: `fun divide(a: Float, b: Float) -> Result[Float]
    if b == 0.0
        return Err("Division par zéro")
    end
    return Ok(a / b)
end

match divide(10.0, 2.0)
    Ok(value) => echo("Résultat : {value}")
    Err(message) => echo(message)
end`,
  },
  {
    id: "collections",
    label: "Collections",
    level: "Annexe",
    filename: "collections.air",
    code: `numbers = [3, 1, 2]
numbers.append(4)
output numbers.sort()

words = ["air", "lang"]
output words.join("-")`,
  },
] as const;

type CopyState = "idle" | "copied" | "error";

export function CodePlayground({ version }: { version: string }) {
  const [activeId, setActiveId] = useState<(typeof examples)[number]["id"]>("hello");
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const active = examples.find((example) => example.id === activeId) ?? examples[0];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(active.code);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 1600);
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-950/20">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 truncate font-mono text-xs text-slate-400">{active.filename}</span>
          <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">{active.level}</span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={copyCode}
          className="h-8 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="Copier le code AirLang"
        >
          {copyState === "copied" ? <Check className="text-emerald-400" /> : <Copy />}
          <span className="hidden sm:inline">
            {copyState === "copied" ? "Copié" : copyState === "error" ? "Erreur" : "Copier"}
          </span>
        </Button>
      </div>
      <div className="flex gap-1 border-b border-white/10 px-3 pt-3" role="tablist" aria-label="Exemples AirLang">
        {examples.map((example) => (
          <button
            key={example.id}
            type="button"
            role="tab"
            aria-selected={active.id === example.id}
            onClick={() => setActiveId(example.id)}
            className={cn(
              "rounded-t-lg px-3 py-2 font-mono text-xs transition-colors",
              active.id === example.id
                ? "bg-white/10 text-white"
                : "text-slate-500 hover:bg-white/5 hover:text-slate-300",
            )}
          >
            {example.label}
          </button>
        ))}
      </div>
      <div className="min-h-[330px] p-5 sm:p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="overflow-x-auto font-mono text-[13px] leading-6 text-slate-200"
          >
            <code>{active.code}</code>
          </motion.pre>
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-2">
          <Terminal className="size-3.5" />
          AirLang {version}
        </span>
        <span>.air → C → natif</span>
      </div>
    </div>
  );
}
