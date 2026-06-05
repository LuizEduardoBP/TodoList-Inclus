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
        <form onSubmit={handleSubmeter} className="todo-form">
            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Adicione uma nova meta de estudo..."
                className="todo-input"
            />
            <button
                type="submit"
                className="todo-button"
            >
                Adicionar
            </button>
        </form>
    );
}