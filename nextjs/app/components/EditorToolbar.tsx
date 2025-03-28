"use client";

interface EditorToolbarProps {
    onSave: () => void;
    onExport: () => void;
    onViewToggle: () => void;
    isViewMode: boolean;
}

export default function EditorToolbar({
    onSave,
    onExport,
    onViewToggle,
    isViewMode,
}: EditorToolbarProps) {
    return (
        <div className="bg-gray-800 p-2 flex items-center justify-between">
            <div className="flex space-x-2">
                <button
                    onClick={onSave}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h-2v5.586l-1.293-1.293z" />
                    </svg>
                    Save
                </button>
                <button
                    onClick={onExport}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors flex items-center"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                    Export MD
                </button>
            </div>
            <button
                onClick={onViewToggle}
                className={`px-4 py-2 ${
                    isViewMode
                        ? "bg-purple-500 hover:bg-purple-600"
                        : "bg-gray-500 hover:bg-gray-600"
                } text-white rounded transition-colors flex items-center`}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path
                        fillRule="evenodd"
                        d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                        clipRule="evenodd"
                    />
                </svg>
                {isViewMode ? "Edit Mode" : "Preview Mode"}
            </button>
        </div>
    );
}
