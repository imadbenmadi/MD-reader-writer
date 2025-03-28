"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link
                            href="/"
                            className="text-xl font-bold text-gray-800"
                        >
                            MD Editor & Viewer
                        </Link>
                    </div>
                    <div className="flex space-x-4">
                        <Link
                            href="/editor"
                            className={`px-3 py-2 rounded-md text-sm font-medium ${
                                pathname === "/editor"
                                    ? "bg-gray-900 text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            Editor
                        </Link>
                        <Link
                            href="/viewer"
                            className={`px-3 py-2 rounded-md text-sm font-medium ${
                                pathname === "/viewer"
                                    ? "bg-gray-900 text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            Viewer
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
