import React, { useState } from "react";

interface TodoFormProps {
    onAdicionarTarefa: (texto: string) => void;
}

export function TodoForm({ onAdicionarTarefa }: TodoFormProps) {
    const [texto, setTexto] = useState("");

    const handleSubmeter = (evento: React.FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        if (!texto.trim()) return;

        onAdicionarTarefa(texto);
        setTexto("");
    };

    return (
        <form onSubmit={handleSubmeter} className="flex gap-2 mb-6">
            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Adicione uma nova meta de estudo..."
                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
            <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-sm transition-colors text-sm"
            >
                Adicionar
            </button>
        </form>
    );
}