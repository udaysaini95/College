"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Heebo } from "next/font/google";

const heebo = Heebo({ subsets: ["latin"] });

type Course = {
    id: number;
    collegeName: string;
    courseName: string;
    fees: number;
};

interface Props {
    onClose: () => void;
}

function formatFees(fees: number): string {
    if (fees >= 100000) {
        return `₹${(fees / 100000).toFixed(1)} LPA`;
    }
    return `₹${fees.toLocaleString("en-IN")}`;
}

export default function CourseSearchModal({ onClose }: Props) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Course[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKey);
        inputRef.current?.focus();
        return () => document.removeEventListener("keydown", handleKey);
    }, [onClose]);

    // Debounced search
    const search = useCallback(async (value: string) => {
        const trimmed = value.trim();
        if (!trimmed) {
            setResults([]);
            setSearched(false);
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
            const data: Course[] = await res.json();
            setResults(data);
            setSearched(true);
        } catch {
            setResults([]);
            setSearched(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            search(query);
        }, 300);
        return () => clearTimeout(timer);
    }, [query, search]);

    return (
        /* Backdrop */
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(33, 36, 61, 0.6)", backdropFilter: "blur(6px)" }}
            onClick={onClose}
        >
            {/* Modal panel */}
            <div
                className={`${heebo.className} relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl overflow-hidden`}
                style={{
                    backgroundColor: "#fff",
                    boxShadow: "0 25px 60px rgba(33, 36, 61, 0.35)",
                    animation: "modalIn 0.25s ease",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div
                    className="flex items-center justify-between px-7 py-5"
                    style={{ backgroundColor: "#F98585" }}
                >
                    <div>
                        <h2 className="text-white font-black text-2xl">Course Finder</h2>
                        <p className="text-white/80 text-sm mt-0.5">
                            Search by course name to find colleges &amp; fees
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="w-9 h-9 flex items-center justify-center rounded-full text-white font-bold text-xl transition-all"
                        style={{ backgroundColor: "rgba(255,255,255,0.25)" }}
                        onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.45)")
                        }
                        onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.25)")
                        }
                    >
                        ×
                    </button>
                </div>

                {/* Search input */}
                <div className="px-7 py-5" style={{ borderBottom: "1px solid #f0e8e8" }}>
                    <div className="relative">
                        {/* Search icon */}
                        <svg
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                            />
                        </svg>
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g. Computer Science, MBA, MBBS…"
                            className="w-full pl-12 pr-5 py-3.5 rounded-xl text-[15px] outline-none transition-all"
                            style={{
                                backgroundColor: "#FAF5F5",
                                border: "2px solid transparent",
                                color: "#21243D",
                            }}
                            onFocus={(e) =>
                                (e.currentTarget.style.border = "2px solid #F98585")
                            }
                            onBlur={(e) =>
                                (e.currentTarget.style.border = "2px solid transparent")
                            }
                        />
                        {query && (
                            <button
                                onClick={() => setQuery("")}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
                            >
                                ×
                            </button>
                        )}
                    </div>
                </div>

                {/* Results area */}
                <div className="overflow-y-auto flex-1 px-7 py-4">
                    {loading && (
                        <div className="flex justify-center items-center py-12">
                            <div
                                className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin"
                                style={{ borderColor: "#F98585", borderTopColor: "transparent" }}
                            />
                        </div>
                    )}

                    {!loading && searched && results.length === 0 && (
                        <div className="text-center py-12">
                            <div className="text-5xl mb-3">🎓</div>
                            <p className="text-lg font-semibold" style={{ color: "#21243D" }}>
                                No courses found
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                                Try a different keyword like &quot;MBA&quot; or &quot;Engineering&quot;
                            </p>
                        </div>
                    )}

                    {!loading && !searched && !query && (
                        <div className="text-center py-10">
                            <div className="text-5xl mb-3">🔍</div>
                            <p className="text-gray-400 text-sm">
                                Start typing to search courses across top Indian colleges
                            </p>
                        </div>
                    )}

                    {!loading && results.length > 0 && (
                        <div className="space-y-3 pb-3">
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
                                {results.length} college{results.length !== 1 ? "s" : ""} found
                            </p>
                            {results.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between p-4 rounded-xl transition-all"
                                    style={{
                                        backgroundColor: "#FAF5F5",
                                        border: "1px solid #F4E2E2",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.backgroundColor = "#F4E2E2")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.backgroundColor = "#FAF5F5")
                                    }
                                >
                                    {/* Left: college + course */}
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-base flex-shrink-0"
                                            style={{ backgroundColor: "#F98585" }}
                                        >
                                            {item.collegeName.charAt(0)}
                                        </div>
                                        <div>
                                            <p
                                                className="font-bold text-sm"
                                                style={{ color: "#21243D" }}
                                            >
                                                {item.collegeName}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-0.5">
                                                {item.courseName}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right: fees badge */}
                                    <div
                                        className="text-sm font-bold px-3 py-1.5 rounded-lg flex-shrink-0"
                                        style={{ backgroundColor: "#F98585", color: "#fff" }}
                                    >
                                        {formatFees(item.fees)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Animation keyframe via style tag */}
            <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
      `}</style>
        </div>
    );
}
