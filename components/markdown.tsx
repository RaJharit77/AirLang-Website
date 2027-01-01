import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyButton } from "@/components/copy-button";
import { REPO_URL } from "@/lib/airlang";

/** Transforme un lien relatif du dépôt en page du site, sinon en lien GitHub. */
function resolveLink(href: string, file: string, ref: string) {
  if (/^([a-z]+:|#)/i.test(href)) return href;
  const url = new URL(href, `https://repo.invalid/${file}`);
  const path = url.pathname.slice(1);
  const chapter = path.match(/^docs\/guide\/\d+-(.+)\.md$/)?.[1];
  if (chapter) return `/guide/${chapter}`;
  if (path === "docs/guide/README.md") return "/guide";
  if (path === "docs/stdlib/") return "/reference";
  const stdlib = path.match(/^docs\/stdlib\/(.+)\.md$/)?.[1];
  if (stdlib) return `/reference/stdlib-${stdlib}`;
  const doc = path.match(/^docs\/(spec|syntax-freeze|memory|stability|dependencies|cpp-feasibility)\.md$/)?.[1];
  if (doc) return `/reference/${doc}`;
  return `${REPO_URL}/blob/${ref}/${path}${url.hash}`;
}

function textContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textContent).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textContent(node.props.children);
  return "";
}

export function Markdown({ children, file, gitRef }: { children: string; file: string; gitRef: string }) {
  return (
    <div className="doc-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Le titre de page est déjà affiché par la page elle-même.
          h1: () => null,
          a: ({ href = "", children: label }) => {
            const target = resolveLink(href, file, gitRef);
            return target.startsWith("/") ? (
              <Link href={target}>{label}</Link>
            ) : (
              <a href={target} target="_blank" rel="noreferrer">{label}</a>
            );
          },
          pre: ({ children }) => {
            const value = textContent(children).replace(/\n$/, "");
            return (
              <div className="relative">
                <pre style={{ margin: 0, paddingRight: "3rem" }}>{children}</pre>
                {value && (
                  <CopyButton
                    value={value}
                    label="Copier le bloc de code"
                    className="absolute right-2 top-2 text-slate-400 hover:bg-white/10 hover:text-white"
                  />
                )}
              </div>
            );
          },
          table: ({ children: rows }) => (
            <div className="overflow-x-auto">
              <table>{rows}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
