"use client";
import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import { FiCopy, FiCheck } from "react-icons/fi";

interface MarkdownRendererProps {
  content: string;
}

const CodeBlock = ({ inline, className, children, ...props }: any) => {
  const match = /language-(\w+)/.exec(className || "");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = Array.isArray(children) ? children.join("") : String(children);
    navigator.clipboard.writeText(text.replace(/\n$/, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const code = Array.isArray(children) ? children.join("") : String(children);

  return !inline ? (
    <div className="relative group my-6 rounded-[20px] overflow-hidden bg-[#000000]">
      <div className="flex items-center justify-between px-5 py-3 bg-[#181824] border-b border-[#26253b]">
        <span className="text-[12px] text-[#8e8da0] font-mono">
          {match ? match[1].toUpperCase() : "TEXT"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-2 text-[12px] text-[#8e8da0] hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <FiCheck className="text-[#ff4a36]" />
              <span className="text-white">Copied</span>
            </>
          ) : (
            <>
              <FiCopy />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        style={vscDarkPlus}
        language={match ? match[1] : "text"}
        PreTag="div"
        showLineNumbers
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: "#000000",
          padding: "1.5rem",
        }}
        {...props}
      >
        {code.replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  ) : (
    <code
      className={`${
        className || ""
      } bg-[#181824] px-2 py-0.5 rounded-[6px] text-[13px] text-[#ff4a36]`}
      {...props}
    >
      {children}
    </code>
  );
};

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:text-white prose-a:text-[#ff4a36] prose-strong:text-white">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code: CodeBlock,
          h1: ({ node, ...props }) => (
            <h1
              className="font-display text-[32px] font-semibold mt-8 mb-4 text-white tracking-[-0.02em]"
              {...props}
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              className="font-display text-[24px] font-semibold mt-8 mb-4 text-white border-b border-[#181824] pb-2 tracking-[-0.02em]"
              {...props}
            />
          ),
          h3: ({ node, ...props }) => (
            <h3
              className="font-display text-[20px] font-semibold mt-6 mb-3 text-white tracking-[-0.02em]"
              {...props}
            />
          ),
          p: ({ node, ...props }) => (
            <p className="text-[#c4c4c8] text-[16px] leading-[1.6] mb-4" {...props} />
          ),
          ul: ({ node, ...props }) => (
            <ul
              className="list-disc list-inside mb-4 text-[#c4c4c8] space-y-1.5"
              {...props}
            />
          ),
          ol: ({ node, ...props }) => (
            <ol
              className="list-decimal list-inside mb-4 text-[#c4c4c8] space-y-1.5"
              {...props}
            />
          ),
          li: ({ node, ...props }) => <li className="ml-4" {...props} />,
          blockquote: ({ node, ...props }) => (
            <blockquote
              className="border-l-2 border-[#ff4a36] pl-4 italic text-[#8e8da0] my-5"
              {...props}
            />
          ),
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-5 rounded-[14px] bg-[#181824]">
              <table className="min-w-full table-auto border-collapse" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => (
            <th
              className="px-4 py-3 bg-[#181824] text-white text-left text-[13px] font-medium border-b border-[#26253b]"
              {...props}
            />
          ),
          td: ({ node, ...props }) => (
            <td
              className="px-4 py-3 text-[#8e8da0] text-[14px] border-b border-[#26253b] align-top"
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
