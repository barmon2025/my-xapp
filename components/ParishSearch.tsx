"use client";

import { useState } from "react";

export interface ParishData {
    id: number;
    nombre: string;
    telefono: number | string;
    email: string;
    poblacion: string;
    unidad: string;
    moderador: string;
    telModerador: number | string;
    arcipestazgo: string;
    arcipreste: string;
    telArcipreste: number | string;
    animador: string;
    telAnimador: number | string;
}

interface ParishSearchProps {
    data: ParishData[];
}

export default function ParishSearch({ data }: ParishSearchProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedParish, setSelectedParish] = useState<ParishData | null>(null);

    const handleSearch = (term: string) => {
        setSearchTerm(term);
        if (term.length > 2) {
            // Simple case-insensitive search
            const found = data.find((item) =>
                item.poblacion.toLowerCase().includes(term.toLowerCase())
            );
            setSelectedParish(found || null);
        } else {
            setSelectedParish(null);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto p-4 flex flex-col gap-6">
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                <input
                    type="text"
                    placeholder="Busca tu población (ej. Fraga)"
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="relative w-full bg-slate-900 text-white placeholder-slate-400 rounded-lg px-4 py-3 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-600 border border-slate-700 shadow-xl"
                />
            </div>

            {selectedParish ? (
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur opacity-75 transition duration-1000"></div>
                    <div className="relative bg-slate-800 rounded-xl p-6 shadow-2xl border border-slate-700 text-slate-100">
                        <h2 className="text-xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                            Detalles de la Parroquia
                        </h2>
                        <p className="text-lg leading-relaxed">
                            El Responsable de la parroquia <span className="font-semibold text-cyan-300">{selectedParish.poblacion}</span> es el Mosen <span className="font-semibold text-cyan-300">{selectedParish.nombre}</span>, su número telefónico es <span className="font-mono text-cyan-300">{selectedParish.telefono}</span>.
                        </p>
                    </div>
                </div>
            ) : (
                searchTerm.length > 2 && (
                    <div className="text-center text-slate-400 animate-pulse">
                        No se encontraron resultados para &quot;{searchTerm}&quot;
                    </div>
                )
            )}
        </div>
    );
}
