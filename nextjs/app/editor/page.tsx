"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import EditorToolbar from "../components/EditorToolbar";
import "katex/dist/katex.min.css";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

const MDEditor = dynamic(
    () => import("@uiw/react-md-editor").then((mod) => mod.default),
    { ssr: false }
);

export default function EditorPage() {
    const router = useRouter();
    const [value, setValue] = useState<string | undefined>(
        "# Welcome to Markdown Editor\n\nStart writing your content here..."
    );
    const [isViewMode, setIsViewMode] = useState(false);

    const handleSave = useCallback(() => {
        // Save to localStorage
        if (value) {
            localStorage.setItem("markdown-content", value);
            alert("Content saved successfully!");
        }
    }, [value]);

    const handleExport = useCallback(() => {
        if (value) {
            // Create a blob with the markdown content
            const blob = new Blob([value], { type: "text/markdown" });
            const url = URL.createObjectURL(blob);

            // Create a temporary link element and trigger download
            const link = document.createElement("a");
            link.href = url;
            link.download = "document.md";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
    }, [value]);

    const toggleView = useCallback(() => {
        if (isViewMode) {
            setIsViewMode(false);
        } else {
            router.push("/viewer");
        }
    }, [isViewMode, router]);

    return (
        <div data-color-mode="dark" className="min-h-screen bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-white mb-8">
                    Markdown Editor
                </h1>
                <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                    <EditorToolbar
                        onSave={handleSave}
                        onExport={handleExport}
                        onViewToggle={toggleView}
                        isViewMode={isViewMode}
                    />
                    <div className="wmde-markdown-var"></div>
                    <MDEditor
                        value={value}
                        onChange={setValue}
                        preview="live"
                        height={600}
                        visibleDragbar={false}
                        style={{ backgroundColor: "rgb(31, 41, 55)" }}
                        previewOptions={{
                            className: "custom-html-style",
                            style: {
                                backgroundColor: "rgb(31, 41, 55)",
                                color: "white",
                            },
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
