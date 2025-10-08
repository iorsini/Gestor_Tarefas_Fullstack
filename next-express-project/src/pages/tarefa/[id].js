// Aqui estamos importando coisas importantes pra esse arquivo funcionar:

// useState e useEffect vêm do React. 
// useState serve pra guardar informações dentro do componente.
// useEffect serve pra fazer algo automaticamente quando o componente aparece na tela (ou muda alguma coisa).
import { useState, useEffect } from 'react'

// useRouter vem do Next.js e serve pra pegar informações da URL (tipo o id da tarefa).
import { useRouter } from 'next/router'

// Link é usado pra criar links entre páginas no Next.js (tipo um "a href" mais moderno).
import Link from 'next/link'

// E aqui importamos uma função que busca uma tarefa específica na API pelo id dela.
import { buscartarefaPorIdAPI } from '@/services/api'

// Agora começa o nosso componente, que mostra os DETALHES de uma tarefa.
export default function tarefaDetalhes() {
  // Criamos uma variável "router" que contém informações sobre a navegação (tipo URL, parâmetros etc).
  const router = useRouter()

  // Da URL, pegamos o "id" da tarefa (ex: /tarefas/3 → id = 3)
  const { id } = router.query

  // Aqui criamos um "estado" pra guardar os dados da tarefa que vamos buscar.
  // Começa como null porque ainda não sabemos qual é a tarefa.
  const [tarefa, settarefa] = useState(null)

  // E outro estado chamado "loading", que começa como true (porque estamos carregando os dados).
  const [loading, setLoading] = useState(true)

  // useEffect: esse carinha roda automaticamente quando o "id" muda.
  // Ou seja, quando entramos em uma nova página de tarefa.
  useEffect(() => {
    // Criamos uma função assíncrona pra buscar a tarefa (porque precisamos esperar a resposta da API).
    const carregartarefa = async () => {
      // Se ainda não tiver um id (tipo quando a página acabou de abrir), não faz nada.
      if (!id) return
      
      try {
        // Tentamos buscar a tarefa na API.
        const data = await buscartarefaPorIdAPI(id)

        // Se der certo, guardamos a tarefa dentro da variável "tarefa" usando settarefa.
        settarefa(data)
      } catch (error) {
        // Se der erro, mostramos no console e avisamos o usuário.
        console.error(error)
        alert('Erro ao carregar tarefa')
      } finally {
        // De qualquer forma (dando certo ou errado), avisamos que o carregamento terminou.
        setLoading(false)
      }
    }
    
    // Chamamos a função que acabamos de criar.
    carregartarefa()

    // O useEffect só roda de novo se o "id" mudar.
  }, [id])

  // Se ainda estamos carregando os dados, mostramos "Carregando..."
  if (loading) return <div className="text-center">Carregando...</div>

  // Se terminou de carregar mas a tarefa não existe (null), mostramos "tarefa não encontrado"
  if (!tarefa) return <div className="text-center">tarefa não encontrado</div>

  // Se deu tudo certo e temos a tarefa, mostramos as informações dela.
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Link pra voltar pra página de todas as tarefas */}
      <Link href="/tarefas" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Voltar às tarefas
      </Link>

      {/* Parte central do conteúdo */}
      <div className="max-w-2xl mx-auto text-center">
        {/* Título grandão com o nome da tarefa */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{tarefa.nome}</h1>

        {/* Aqui mostra o valor de "checked" — no seu caso, se quiser, pode mudar isso pra mostrar se está concluída */}
        <p className="text-3xl font-bold text-blue-600 mb-6">{tarefa.checked ? "Concluído" : "Pendente"}</p>
        
        {/* Caixinha bonitinha com o ID da tarefa */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-gray-700">
            ID da tarefa: <span className="font-semibold">{tarefa.id}</span>
          </p>
        </div>
      </div>
    </div>
  )
}