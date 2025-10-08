// Importa o useState do React (pra guardar e atualizar dados dentro do componente)
import { useState } from 'react'
// Importa a função que manda os dados pro backend (API)
import { adicionarTarefaAPI } from '@/services/api'

// Esse é o componente que aparece quando queremos ADICIONAR uma nova tarefa
export default function AdicionarTarefa({ isOpen, onClose, onSuccess }) {
  // Aqui criamos um "estado" chamado formData, que guarda os dados do formulário.
  // Ele começa com nome vazio e a tarefa marcada como "false" (não concluída).
  const [formData, setFormData] = useState({
    nome: '',
    checked: false
  })

  // handleChange é chamada toda vez que o usuário digita algo ou clica no checkbox.
  // Ela serve pra atualizar o formData com o novo valor.
  function handleChange(e) {
    // Pega informações do input (nome, valor, tipo e se está marcado)
    const { name, value, type, checked } = e.target

    // Atualiza o estado, mudando só o campo que foi alterado
    // Se for um checkbox, pega o valor "checked" (true/false)
    // Se for texto, pega o valor digitado
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  // handleSubmit é chamada quando o usuário clica no botão "Adicionar"
  async function handleSubmit(e) {
    e.preventDefault() // Impede a página de recarregar (comportamento padrão do form)

    try {
      // Envia os dados da nova tarefa pro backend
      await adicionarTarefaAPI(formData)

      // Mostra um alerta confirmando que deu certo
      alert('Tarefa adicionada com sucesso!')

      // Limpa o formulário (volta aos valores iniciais)
      setFormData({ nome: '', checked: false })

      // Diz pro componente principal atualizar a lista de tarefas
      onSuccess()

      // Fecha o modal
      onClose()
    } catch (error) {
      // Se der erro, mostra mensagem e escreve no console
      alert('Erro ao adicionar tarefa')
      console.error(error)
    }
  }

  // handleClose serve pra limpar o formulário e fechar o modal
  function handleClose() {
    setFormData({ nome: '', checked: false })
    onClose()
  }

  // Se o modal não estiver aberto, não mostra nada (retorna null)
  if (!isOpen) return null

  // Parte visual do componente (HTML + classes do Tailwind)
  return (
    // Fundo translúcido que cobre a tela
    <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">

      {/* Caixinha branca no centro da tela (o modal) */}
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">

        {/* Cabeçalho do modal com título e botão de fechar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">➕ Adicionar Tarefa</h2>
          {/* Botão de fechar (o "x" no canto) */}
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ✕
          </button>
        </div>

        {/* Formulário que o usuário preenche */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Campo de texto pro nome da tarefa */}
          <div>
            {/* Título do campo */}
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
              Nome da Tarefa
            </label>

            {/* Caixinha de texto pra digitar o nome */}
            <input
              type="text" // tipo texto
              id="nome" // identificador único
              name="nome" // nome usado no estado
              value={formData.nome} // mostra o valor atual
              onChange={handleChange} // atualiza quando digita
              required // obrigatório
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Fazer café" // texto de exemplo dentro da caixinha
            />
          </div>

          {/* Checkbox pra marcar se a tarefa já foi concluída */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox" // tipo checkbox (caixinha de marcação)
              id="checked"
              name="checked"
              checked={formData.checked} // valor booleano (true/false)
              onChange={handleChange} // atualiza o valor quando clica
              className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            {/* Texto ao lado da caixinha */}
            <label htmlFor="checked" className="text-sm font-medium text-gray-700">
              Tarefa concluída
            </label>
          </div>

          {/* Botões embaixo (igual no EditarTarefa pra combinar) */}
          <div className="flex space-x-3 pt-4">
            {/* Botão azul pra adicionar (igual estilo do botão "Atualizar") */}
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex-1"
            >
              Adicionar
            </button>

            {/* Botão cinza pra cancelar */}
            <button
              type="button"
              onClick={handleClose}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex-1"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}