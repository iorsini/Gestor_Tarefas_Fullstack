// ===============================
// 📡 ARQUIVO: api.js
// Esse arquivo é o “mensageiro” que fala com o backend (o servidor).
// Ele é quem envia e recebe informações sobre as tarefas.
// ===============================

// Aqui a gente guarda o endereço base da API.
// Em vez de repetir "http://localhost:3000/api/tarefas" em todo lugar,
// colocamos nessa variável pra ficar mais limpo e fácil de mudar depois.
const API_URL = 'http://localhost:3000/api/tarefas'



// =============================================
// 🔍 FUNÇÃO 1: Buscar TODAS as tarefas
// =============================================
export async function buscarTarefasAPI() {
  // A função fetch() é o mensageiro que vai até o servidor pedir os dados.
  const res = await fetch(API_URL)

  // Se a resposta não foi “OK” (status 200–299), joga um erro.
  if (!res.ok) throw new Error('Erro ao buscar tarefas')

  // Se deu tudo certo, transforma a resposta (que vem em formato texto)
  // em um objeto JavaScript (JSON).
  return res.json()
}



// =============================================
// ➕ FUNÇÃO 2: Criar uma NOVA tarefa
// =============================================
export async function criarTarefaAPI(tarefa) {
  // Aqui usamos o método "POST" porque estamos ENVIANDO uma nova tarefa.
  const res = await fetch(API_URL, {
    method: 'POST', // método da requisição
    headers: { 'Content-Type': 'application/json' }, // diz que estamos mandando JSON
    body: JSON.stringify(tarefa), // transforma o objeto JS em texto JSON
  })

  // Se algo deu errado, lança um erro.
  if (!res.ok) throw new Error('Erro ao criar tarefa')

  // Se deu certo, devolve o que o servidor respondeu (normalmente a tarefa criada).
  return res.json()
}



// =============================================
// ✏️ FUNÇÃO 3: Atualizar uma tarefa EXISTENTE
// =============================================
export async function atualizarTarefaAPI(id, tarefaAtualizada) {
  // Agora usamos o método PUT, porque estamos ATUALIZANDO algo já existente.
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tarefaAtualizada),
  })

  if (!res.ok) throw new Error('Erro ao atualizar tarefa')

  return res.json()
}



// =============================================
// ❌ FUNÇÃO 4: Deletar (eliminar) uma tarefa
// =============================================
export async function eliminarTarefaAPI(id) {
  // Método DELETE: usado pra apagar uma tarefa.
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!res.ok) throw new Error('Erro ao eliminar tarefa')

  return res.json() // normalmente o servidor devolve uma mensagem tipo “tarefa apagada com sucesso”.
}



// =============================================
// 🔎 FUNÇÃO 5: Buscar UMA tarefa específica (por ID)
// =============================================
export async function buscarTarefaPorIdAPI(id) {
  // Aqui juntamos o ID à URL pra buscar só aquela tarefa.
  const res = await fetch(`${API_URL}/${id}`)
  if (!res.ok) throw new Error('Erro ao buscar tarefa')
  return res.json()
}



// =============================================
// 🔎 FUNÇÃO 6: Buscar tarefa por ID (versão duplicada com try/catch)
// =============================================
// Essa é praticamente igual à de cima, mas com tratamento de erro mais detalhado.
export async function buscartarefaPorIdAPI(id) {
  try {
    // Vai buscar a tarefa com o id indicado.
    const response = await fetch(`/api/tarefas/${id}`)
    
    // Se a resposta não for boa, mostramos no console pra ajudar a depurar.
    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao carregar tarefa')
    }
    
    // Transformamos o texto da resposta em JSON (objeto).
    const data = await response.json()
    return data

  } catch (error) {
    // Se algo deu errado (tipo falta de conexão ou erro no servidor), mostramos no console.
    console.error('Erro ao carregar tarefa:', error)
    throw error // re-lança o erro pra quem chamou a função lidar com ele.
  }
}



// =============================================
// ➕ FUNÇÃO 7: Adicionar uma nova tarefa (versão duplicada com try/catch)
// =============================================
export async function adicionarTarefaAPI(dadostarefa) {
  try {
    // POST = enviar nova tarefa pro servidor.
    const response = await fetch('/api/tarefas', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dadostarefa)
    })

    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao adicionar tarefa')
    }
    
    const resultado = await response.json()
    return resultado

  } catch (error) {
    console.error('Erro ao adicionar tarefa:', error)
    throw error
  }
}



// =============================================
// ✏️ FUNÇÃO 8: Atualizar tarefa (versão duplicada com try/catch)
// =============================================
export async function atualizartarefaAPI(id, dadostarefa) {
  try {
    // PUT = atualizar tarefa existente.
    const response = await fetch(`/api/tarefas/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dadostarefa)
    })

    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao atualizar tarefa')
    }
    
    const resultado = await response.json()
    return resultado

  } catch (error) {
    console.error('Erro ao atualizar tarefa:', error)
    throw error
  }
}



// =============================================
// ❌ FUNÇÃO 9: Deletar tarefa (versão duplicada com try/catch)
// =============================================
export async function eliminartarefaAPI(id) {
  try {
    const response = await fetch(`/api/tarefas/${id}`, { 
      method: 'DELETE' 
    })
    
    if (!response.ok) {
      console.error('Erro na resposta:', response.status, response.statusText)
      throw new Error('Erro ao eliminar tarefa')
    }

    return true // se der tudo certo, devolve “true” (tarefa deletada com sucesso)

  } catch (error) {
    console.error('Erro ao eliminar tarefa:', error)
    throw error
  }
}