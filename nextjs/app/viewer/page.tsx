"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import "katex/dist/katex.min.css";
import "@uiw/react-markdown-preview/markdown.css";

export default function ViewerPage() {
    const router = useRouter();
    const [content, setContent] = useState("");

    useEffect(() => {
        // Load content from localStorage
        const savedContent = localStorage.getItem("markdown-content");
        if (savedContent) {
            setContent(savedContent);
        }
    }, []);

    return (
        <div data-color-mode="dark" className="min-h-screen bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        Markdown Viewer
                    </h1>
                    <button
                        onClick={() => router.push("/editor")}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-2"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                            <path
                                fillRule="evenodd"
                                d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                                clipRule="evenodd"
                            />
                        </svg>
                        Edit
                    </button>
                </div>
                <div className="bg-gray-800 rounded-lg shadow-lg p-8 text-white">
                    <div className="wmde-markdown-var"></div>
                    <ReactMarkdown
                        className="wmde-markdown custom-html-style"
                        remarkPlugins={[remarkMath]}
                        rehypePlugins={[
                            rehypeKatex,
                            rehypeHighlight,
                            rehypeRaw,
                            rehypeSanitize,
                        ]}
                    >
                        {content ||
                            "# No content available\n\nPlease create some content in the editor."}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    );
}
