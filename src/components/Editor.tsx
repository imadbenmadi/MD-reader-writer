import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Editor: React.FC = () => {
    const [markdown, setMarkdown] = useState("");
    const navigate = useNavigate();

    const handleSave = () => {
        localStorage.setItem("markdown-content", markdown);
        navigate("/viewer");
    };

    const insertMarkdown = (type: string) => {
        const textarea = document.querySelector("textarea");
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = markdown.substring(start, end);
        let insertion = "";

        switch (type) {
            case "bold":
                insertion = `**${selectedText || "bold text"}**`;
                break;
            case "italic":
                insertion = `*${selectedText || "italic text"}*`;
                break;
            case "strike":
                insertion = `~~${selectedText || "strikethrough text"}~~`;
                break;
            case "code":
                insertion = `\`${selectedText || "code"}\``;
                break;
            case "link":
                insertion = `[${selectedText || "link text"}](url)`;
                break;
            case "image":
                insertion = `![${selectedText || "alt text"}](image-url)`;
                break;
            case "quote":
                insertion = `> ${selectedText || "quote"}`;
                break;
            case "list":
                insertion = `\n- ${selectedText || "list item"}`;
                break;
            case "numbered":
                insertion = `\n1. ${selectedText || "numbered item"}`;
                break;
            case "heading":
                insertion = `\n# ${selectedText || "heading"}`;
                break;
        }

        const newText =
            markdown.substring(0, start) + insertion + markdown.substring(end);
        setMarkdown(newText);
    };

    return (
        <div className="bg-white shadow-lg rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                    Markdown Editor
                </h2>
                <button
                    onClick={handleSave}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Save & View
                </button>
            </div>

            <div className="border-b border-gray-200 mb-4">
                <div className="flex flex-wrap gap-2 py-2">
                    <button
                        onClick={() => insertMarkdown("bold")}
                        className="toolbar-btn"
                        title="Bold"
                    >
                        <strong>B</strong>
                    </button>
                    <button
                        onClick={() => insertMarkdown("italic")}
                        className="toolbar-btn"
                        title="Italic"
                    >
                        <em>I</em>
                    </button>
                    <button
                        onClick={() => insertMarkdown("strike")}
                        className="toolbar-btn"
                        title="Strike-through"
                    >
                        <span className="line-through">S</span>
                    </button>
                    <button
                        onClick={() => insertMarkdown("code")}
                        className="toolbar-btn"
                        title="Code"
                    >
                        {"</>"}
                    </button>
                    <button
                        onClick={() => insertMarkdown("link")}
                        className="toolbar-btn"
                        title="Link"
                    >
                        🔗
                    </button>
                    <button
                        onClick={() => insertMarkdown("image")}
                        className="toolbar-btn"
                        title="Image"
                    >
                        🖼
                    </button>
                    <button
                        onClick={() => insertMarkdown("quote")}
                        className="toolbar-btn"
                        title="Quote"
                    >
                        "
                    </button>
                    <button
                        onClick={() => insertMarkdown("list")}
                        className="toolbar-btn"
                        title="Bullet List"
                    >
                        •
                    </button>
                    <button
                        onClick={() => insertMarkdown("numbered")}
                        className="toolbar-btn"
                        title="Numbered List"
                    >
                        1.
                    </button>
                    <button
                        onClick={() => insertMarkdown("heading")}
                        className="toolbar-btn"
                        title="Heading"
                    >
                        H
                    </button>
                </div>
            </div>

            <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="w-full h-[calc(100vh-250px)] p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                placeholder="Write your markdown here..."
            />
        </div>
    );
};

export default Editor;
