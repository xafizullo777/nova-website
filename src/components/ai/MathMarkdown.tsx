"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

interface MathMarkdownProps {
  content: string;
  isUser?: boolean;
}

function normalizeMathDelimiters(text: string): string {
  // Convert \[ ... \] to $$ ... $$ and \( ... \) to $ ... $
  return text
    .replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => `\n$$\n${inner.trim()}\n$$\n`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => `$${inner.trim()}$`);
}

export function MathMarkdown({ content, isUser = false }: MathMarkdownProps) {
  const normalized = normalizeMathDelimiters(content);

  return (
    <div
      className={`nova-math-md space-y-2 text-[14px] leading-relaxed break-words ${
        isUser ? "text-white dark:text-nova-navy" : "text-nova-navy dark:text-white/95"
      }`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ children }) => (
            <h3 className="mt-3 text-base font-extrabold tracking-tight">
              {children}
            </h3>
          ),
          h2: ({ children }) => (
            <h3 className="mt-3 text-[15px] font-extrabold tracking-tight">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="mt-2.5 text-[14.5px] font-extrabold text-nova-blue dark:text-nova-gold">
              {children}
            </h4>
          ),
          h4: ({ children }) => (
            <h5 className="mt-2 text-[14px] font-bold">{children}</h5>
          ),
          p: ({ children }) => <p className="leading-relaxed">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc space-y-1 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1.5 pl-5">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-bold">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          hr: () => (
            <hr className="my-2.5 border-nova-navy/10 dark:border-white/10" />
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-nova-blue/50 pl-3 italic opacity-90 dark:border-nova-gold/60">
              {children}
            </blockquote>
          ),
          code: ({ className, children, ...props }) => {
            const isBlock = Boolean(className);
            if (isBlock) {
              return (
                <code
                  className="block overflow-x-auto rounded-xl bg-[#0B1324] p-3 font-mono text-xs text-emerald-300"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <code
                className={`rounded px-1.5 py-0.5 font-mono text-[12.5px] ${
                  isUser
                    ? "bg-black/15"
                    : "bg-nova-navy/10 dark:bg-white/15"
                }`}
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-2 overflow-x-auto rounded-xl">{children}</pre>
          ),
          table: ({ children }) => (
            <div className="my-2 overflow-x-auto rounded-xl border border-nova-navy/10 dark:border-white/10">
              <table className="w-full border-collapse text-left text-xs">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-nova-navy/10 bg-nova-navy/5 px-3 py-2 font-bold dark:border-white/10 dark:bg-white/5">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-nova-navy/5 px-3 py-2 dark:border-white/5">
              {children}
            </td>
          ),
        }}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
}
