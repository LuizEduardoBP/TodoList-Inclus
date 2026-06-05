import { useState } from "react";
import { CardPerfil } from "./components/CardPerfil";
import { TodoForm } from "./components/TodoForm";

interface Tarefa {
  id: string;
  texto: string;
  concluida: boolean;
}

function App() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const lidarComAdicionarTarefa = (textoDaTarefa: string) => {
    const novaTarefa: Tarefa = {
      id: crypto.randomUUID(),
      texto: textoDaTarefa,
      concluida: false
    };

    setTarefas((estadoAnterior) => [...estadoAnterior, novaTarefa]);
  };

  const alternarConclusao = (id: string) => {
    setTarefas(tarefas.map(tarefa =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 grid md:grid-cols-[350px_1fr] gap-8 max-w-6xl mx-auto items-start">
      <aside>
        <CardPerfil
          nome="Luiz Eduardo"
          cargo="Desenvolvedor Fullstack"
          bio="Monitor Voluntário"
        />
      </aside>

      <main className="bg-white p-8 rounded-2xl shadow-sm border border-gray-300 w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Painel de Atividades</h1>
        <p className="text-gray-500 text-sm mb-6">Acompanhe seu progresso na stack de frontend.</p>

        <TodoForm onAdicionarTarefa={lidarComAdicionarTarefa} />

        <ul className="space-y-2.5">
          {tarefas.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-4">Nenhuma tarefa listada por enquanto.</p>
          ) : (
            tarefas.map((tarefa) => (
              <li
                key={tarefa.id}
                onClick={() => alternarConclusao(tarefa.id)}
                className={`flex items-center p-3.5 border rounded-xl cursor-pointer transition-all select-none text-sm font-medium ${tarefa.concluida
                  ? "bg-gray-50 border-gray-300 text-gray-400 line-through"
                  : "bg-white border-gray-400 text-gray-900 hover:border-gray-300 hover:shadow-sm"
                  }`}
              >
                {tarefa.texto}
              </li>
            ))
          )}
        </ul>
      </main>
    </div>
  );
}

export default App;