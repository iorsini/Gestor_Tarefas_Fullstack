// Importa algumas coisas do React e a função que fala com o backend
import { useState, useEffect } from 'react'
import { atualizarTarefaAPI } from '@/services/api'

// Esse é o componente que aparece quando queremos EDITAR uma tarefa
export default function EditarTarefa({ isOpen, onClose, onSuccess, tarefa }) {
  // Aqui criamos uma caixinha de dados chamada formData, 
  // que guarda o nome da tarefa e se ela está marcada (checked).
  // Começa vazia.
  const [formData, setFormData] = useState({
    nome: '',
    checked: false
  })

  // useEffect é um “efeito colateral”: ele roda toda vez que a variável "tarefa" muda.
  // Se tiver uma tarefa nova pra editar, ele preenche o formulário com os dados dela.
  useEffect(() => {
    if (tarefa) {
      setFormData({
        nome: tarefa.nome || '',        // Se tiver nome, usa ele. Se não tiver, usa vazio.
        checked: tarefa.checked || false // Se tiver checked, usa ele. Se não, marca falso.
      })
    }
  }, [tarefa]) // <- esse array diz “só roda isso quando a variável tarefa mudar”.

  // handleChange é chamado toda vez que a pessoa digita algo no campo ou clica no checkbox.
  function handleChange(e) {
    // Pega informações do input (nome, valor, tipo e se está marcado)
    const { name, value, type, checked } = e.target

    // Atualiza o formData, mudando só o campo que foi alterado.
    // Se o tipo for checkbox, usamos o valor "checked" (true/false),
    // se não, usamos o "value" (texto do input).
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  // Quando o formulário é enviado (clicando em "Atualizar"), 
  // essa função é chamada.
  async function handleSubmit(e) {
    e.preventDefault() // Isso impede o navegador de recarregar a página.

    try {
      // Chama a função que atualiza a tarefa no backend (API).
      await atualizarTarefaAPI(tarefa.id, formData)

      // Mostra um alerta bonitinho avisando que deu certo.
      alert('Tarefa atualizada com sucesso!')

      // Diz pro componente principal que deu tudo certo (pra atualizar a lista).
      onSuccess()

      // Fecha o modal limpando o formulário.
      handleClose()
    } catch (error) {
      // Se der erro, mostra um alerta e escreve o erro no console.
      alert('Erro ao atualizar tarefa')
      console.error(error)
    }
  }

  // handleClose serve pra limpar os campos e fechar o modal.
  function handleClose() {
    setFormData({ nome: '', checked: false })
    onClose()
  }

  // Se o modal não estiver aberto (isOpen = false) OU 
  // não tiver nenhuma tarefa selecionada, 
  // não mostra nada na tela (retorna null).
  if (!isOpen || !tarefa) return null

  // Agora vem a parte visual: o "modal" que aparece por cima da tela.
  return (
    <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
        {/* Cabeçalho do modal */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">✏️ Editar Tarefa</h2>
          {/* Botão de fechar */}
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ✕
          </button>
        </div>

        {/* Formulário de edição */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Campo de texto pro nome */}
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
              Nome da Tarefa
            </label>
            <input
              type="text"                   // Campo de texto normal
              id="nome"                     // Identificador
              name="nome"                   // Nome usado no state
              value={formData.nome}         // Mostra o valor atual do nome
              onChange={handleChange}       // Atualiza o nome conforme digita
              required                      // Não pode ficar vazio
              className="text-gray-700 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Estudar Next.js" // Dica de exemplo no campo
            />
          </div>

          {/* Checkbox de concluída */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"          // Tipo caixa de marcação
              id="checked"
              name="checked"
              checked={formData.checked} // Marca ou desmarca conforme o valor no state
              onChange={handleChange}    // Atualiza o valor quando clica
              className="w-5 h-5"
            />
            <label htmlFor="checked" className="text-sm font-medium text-gray-700">
              Concluída
            </label>
          </div>

          {/* Botões embaixo */}
          <div className="flex space-x-3 pt-4">
            {/* Botão azul pra atualizar */}
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex-1"
            >
              Atualizar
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