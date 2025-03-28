import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useNavigate } from "react-router-dom";

const Viewer: React.FC = () => {
    const [markdown, setMarkdown] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const content = localStorage.getItem("markdown-content");
        if (content) {
            setMarkdown(content);
        }
    }, []);

    const handleEdit = () => {
        navigate("/");
    };

    return (
        <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                    Markdown Preview
                </h2>
                <button
                    onClick={handleEdit}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Edit
                </button>
            </div>
            <div className="prose max-w-none">
                <ReactMarkdown>{markdown}</ReactMarkdown>
            </div>
        </div>
    );
};

export default Viewer;
