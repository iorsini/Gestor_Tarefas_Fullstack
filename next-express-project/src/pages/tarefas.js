// Importa o useState e useEffect do React, para controlar estado e efeitos colaterais
import { useState, useEffect } from 'react'

// Importa o componente Link do Next.js para navegação entre páginas sem recarregar a página
import Link from 'next/link'

// Importa os componentes de modais de adicionar e editar tarefas
import AdicionarTarefa from '@/components/AdicionarTarefa'
import EditarTarefa from '@/components/EditarTarefa'

// Importa funções da API para buscar, atualizar e eliminar tarefas
import { buscarTarefasAPI, eliminarTarefaAPI, atualizarTarefaAPI } from '@/services/api'

// Declara o componente principal da página de tarefas
export default function Tarefas() {
  // Cria o estado que vai armazenar a lista de tarefas
  const [tarefas, settarefas] = useState([])

  // Estado que controla se o modal de adicionar tarefa está aberto
  const [showAddModal, setShowAddModal] = useState(false)

  // Estado que controla se o modal de editar tarefa está aberto
  const [showEditModal, setShowEditModal] = useState(false)

  // Estado que guarda a tarefa que está sendo editada
  const [tarefaToEdit, settarefaToEdit] = useState(null)

  // useEffect executa algo quando o componente é montado (página carregada)
  useEffect(() => {
    buscarTarefas() // Chama a função que busca as tarefas do backend
  }, []) // [] significa que executa só uma vez, quando a página carrega

  // Função para buscar tarefas do backend
  async function buscarTarefas() {
    try {
      const data = await buscarTarefasAPI() // Chama a API que retorna tarefas
      settarefas(data) // Atualiza o estado com as tarefas recebidas
    } catch (error) {
      alert('Erro ao buscar tarefas') // Mostra alerta se der erro
      console.error(error) // Mostra o erro no console para depuração
    }
  }

  // Função para eliminar uma tarefa
  async function eliminarTarefa(id) {
    // Pergunta ao usuário se tem certeza antes de excluir
    if (confirm('Tens a certeza que queres eliminar esta tarefa?')) {
      try {
        await eliminarTarefaAPI(id) // Chama a API para deletar a tarefa
        // Atualiza o estado removendo a tarefa da lista sem precisar recarregar
        settarefas(tarefas.filter(p => p.id !== id))
      } catch (error) {
        alert('Erro ao eliminar tarefa') // Alerta em caso de erro
        console.error(error)
      }
    }
  }

  // Função que abre o modal de edição e define qual tarefa vai ser editada
  function handleEditTarefa(tarefa) {
    settarefaToEdit(tarefa) // Define a tarefa no estado
    setShowEditModal(true) // Abre o modal
  }

  // Função que alterna o status "checked" da tarefa (marcada ou não)
  async function toggleChecked(tarefa) {
    try {
      // Cria uma nova tarefa com o campo checked invertido
      const atualizado = { ...tarefa, checked: !tarefa.checked }
      // Chama a API para atualizar a tarefa no backend
      await atualizarTarefaAPI(tarefa.id, atualizado)
      // Atualiza localmente a lista de tarefas para refletir a mudança
      settarefas(tarefas.map(t => (t.id === tarefa.id ? atualizado : t)))
    } catch (error) {
      alert('Erro ao atualizar tarefa')
      console.error(error)
    }
  }

  // JSX que define a estrutura visual da página
  return (
    <div className="bg-white rounded-lg shadow-md p-6"> {/* Container principal com estilo */}
      <div className="flex justify-between items-center mb-6"> {/* Cabeçalho da página */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">🧾 Gestor de tarefas</h1> {/* Título */}
          <p className="text-gray-600">Gerencie as suas tarefas</p> {/* Subtítulo */}
        </div>
        {/* Botão para abrir modal de adicionar tarefa */}
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-white border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50"
        >
          ➕ Adicionar tarefa
        </button>
      </div>

      {/* Tabela de tarefas */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">ID</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Nome</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Concluída</th>
              <th className="py-3 px-4 text-left font-semibold text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            {/* Para cada tarefa, cria uma linha da tabela */}
            {tarefas.map(tarefa => (
              <tr key={tarefa.id} className="border-b hover:bg-gray-50">
                {/* ID da tarefa */}
                <td className="py-3 px-4 text-gray-900">{tarefa.id}</td>
                {/* Nome da tarefa */}
                <td className="py-3 px-4 text-gray-900 font-medium">{tarefa.nome}</td>
                {/* Checkbox para marcar a tarefa como concluída */}
                <td className="py-3 px-4">
                  <input
                    type="checkbox"
                    checked={tarefa.checked} // Estado atual da tarefa
                    onChange={() => toggleChecked(tarefa)} // Alterna status ao clicar
                    className="w-5 h-5"
                  />
                </td>
                {/* Botões de ação: Ver, Editar, Eliminar */}
                <td className="py-3 px-4">
                  <div className="flex space-x-2">
                    {/* Link para página de detalhes */}
                    <Link
                      href={`/tarefa/${tarefa.id}`}
                      className="bg-white border border-blue-600 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-50"
                    >
                      Ver
                    </Link>
                    {/* Botão para abrir modal de edição */}
                    <button
                      onClick={() => handleEditTarefa(tarefa)}
                      className="bg-white border border-blue-600 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-50"
                    >
                      Editar
                    </button>
                    {/* Botão para eliminar tarefa */}
                    <button
                      onClick={() => eliminarTarefa(tarefa.id)}
                      className="bg-white border border-blue-600 text-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-50"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modais de adicionar e editar tarefas */}
      <AdicionarTarefa
        isOpen={showAddModal} // Passa estado para abrir/fechar
        onClose={() => setShowAddModal(false)} // Função para fechar modal
        onSuccess={buscarTarefas} // Função chamada quanda tarefa é adicionada
      />

      <EditarTarefa
        isOpen={showEditModal} // Passa estado para abrir/fechar
        onClose={() => setShowEditModal(false)} // Função para fechar modal
        onSuccess={buscarTarefas} // Função chamada quanda tarefa é editada
        tarefa={tarefaToEdit} // Passa a tarefa selecionada para o modal
      />
    </div>
  )
}