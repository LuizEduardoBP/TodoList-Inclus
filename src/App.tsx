import { useState } from "react";
import { CardPerfil } from "./components/CardPerfil";
import { TodoForm } from "./components/TodoForm";
import "./App.css";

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
    <div className="app-container">
      <aside>
        <CardPerfil
          nome="Luiz Eduardo"
          cargo="Desenvolvedor Fullstack"
          bio="Monitor Voluntário"
        />
      </aside>

      <main className="todo-container">
        <h1 className="todo-title">Painel de Atividades</h1>
        <p className="todo-subtitle">Acompanhe seu progresso na stack de frontend.</p>

        <TodoForm onAdicionarTarefa={lidarComAdicionarTarefa} />

        <ul className="todo-list">
          {tarefas.length === 0 ? (
            <p className="todo-empty">Nenhuma tarefa listada por enquanto.</p>
          ) : (
            tarefas.map((tarefa) => (
              <li
                key={tarefa.id}
                onClick={() => alternarConclusao(tarefa.id)}
                className={`todo-item ${tarefa.concluida ? "completed" : "pending"}`}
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