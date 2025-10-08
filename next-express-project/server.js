// Importação das dependências necessárias
const express = require("express"); // traz o Express: framework para criar servidor HTTP (rotas, middleware, etc.)
const next = require("next"); // traz o Next.js: framework React que renderiza páginas e cuida das rotas do frontend
const cors = require("cors"); // traz o CORS: middleware que permite pedidos de origens diferentes (frontend <> backend)
const fs = require("fs"); // traz o módulo de ficheiros do Node: permite ler e escrever ficheiros no disco

// Configuração do Next.js
const dev = process.env.NODE_ENV !== "production"; // verifica se estamos em desenvolvimento (true) ou produção (false)
const nextApp = next({ dev }); // cria a instância do Next.js com a configuração de ambiente
const handle = nextApp.getRequestHandler(); // pega a função que lida com as rotas do Next (páginas, assets, etc.)

// Criação da aplicação Express
const app = express(); // inicializa a app Express — aqui vamos definir as rotas da API e middlewares

// Configuração dos middlewares
app.use(cors()); // habilita CORS para aceitar requisições de outros hosts (por exemplo: frontend em localhost:3001)
app.use(express.json()); // habilita leitura automática de JSON no corpo (req.body) de POST/PUT

// ===== BASE DE DADOS LOCAL =====
// Ficheiro JSON que funciona como base de dados simples
const DB_FILE = "./db.json"; // caminho para o ficheiro que vai guardar as tarefas

// Função para ler tarefas do ficheiro JSON
function carregartarefas() {
  if (!fs.existsSync(DB_FILE)) return []; // se o ficheiro não existe, devolve um array vazio (não dá erro)
  const data = JSON.parse(fs.readFileSync(DB_FILE, "utf-8")); // lê o ficheiro como texto e converte para objeto JS
  return data.tarefas || []; // retorna a propriedade `tarefas` do objeto, ou array vazio se não existir
}

// Função para guardar tarefas no ficheiro JSON
function guardartarefas(tarefas) {
  const data = { tarefas }; // cria um objeto com a chave `tarefas` que contém o array recebido
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); // escreve o JSON no ficheiro formatado (2 espaços)
}

// ===== ROTAS DA API REST =====

// GET /api/tarefas - Buscar todos os tarefas
app.get("/api/tarefas", (req, res) => {
  res.json(carregartarefas()); // responde com o array de tarefas em JSON (200 OK implícito)
});

// GET /api/tarefas/:id - Buscar tarefa específica por ID
app.get("/api/tarefas/:id", (req, res) => {
  const tarefas = carregartarefas(); // carrega todas as tarefas do ficheiro
  const tarefa = tarefas.find((p) => p.id === parseInt(req.params.id)); // procura a tarefa com id igual ao parâmetro da URL
  if (!tarefa) return res.status(404).json({ erro: "tarefa não encontrado" }); // se não achar, responde 404 com mensagem
  res.json(tarefa); // se achar, envia a tarefa encontrada em JSON
});

// POST /api/tarefas - Criar nova tarefa
app.post("/api/tarefas", (req, res) => {
  const tarefas = carregartarefas(); // carrega as tarefas atuais
  const { nome, checked } = req.body; // pega `nome` e `checked` do corpo da requisição (esperamos JSON)

  // Cria novo tarefa com ID auto-incrementado
  const novotarefa = {
    id: tarefas.length ? tarefas[tarefas.length - 1].id + 1 : 1, // se houver tarefas pega último id + 1, senão usa 1
    nome, // nome vindo do corpo
    checked: Boolean(checked), // garante que `checked` seja true/false (booleano)
  };

  tarefas.push(novotarefa); // adiciona a nova tarefa ao array local
  guardartarefas(tarefas); // salva o array atualizado no ficheiro db.json
  res.status(201).json(novotarefa); // responde com 201 Created e envia a tarefa criada
});

// PUT /api/tarefas/:id - Atualizar tarefa existente
app.put("/api/tarefas/:id", (req, res) => {
  const tarefas = carregartarefas(); // carrega todas as tarefas
  const index = tarefas.findIndex((p) => p.id === parseInt(req.params.id)); // encontra o índice da tarefa com o id informado
  if (index === -1)
    return res.status(404).json({ erro: "tarefa não encontrado" }); // se não existir, retorna 404

  // Atualiza tarefa mantendo dados originais + dados novos (spread operator)
  tarefas[index] = { ...tarefas[index], ...req.body }; // mescla o que já tinha com os dados novos vindos em req.body
  tarefas[index].checked = Boolean(tarefas[index].checked); // força o campo `checked` a ser booleano
  guardartarefas(tarefas); // salva o array atualizado no ficheiro
  res.json(tarefas[index]); // responde com a tarefa atualizada
});

// DELETE /api/tarefas/:id - Eliminar tarefa
app.delete("/api/tarefas/:id", (req, res) => {
  let tarefas = carregartarefas(); // carrega todas as tarefas
  const index = tarefas.findIndex((p) => p.id === parseInt(req.params.id)); // acha o índice da tarefa a eliminar
  if (index === -1)
    return res.status(404).json({ erro: "tarefa não encontrado" }); // se não achar, 404

  tarefas.splice(index, 1); // remove 1 elemento no índice encontrado (elimina a tarefa)
  guardartarefas(tarefas); // grava o array atualizado no ficheiro
  res.json({ mensagem: "tarefa eliminado com sucesso" }); // responde com mensagem de confirmação
});

// ===== INTEGRAÇÃO NEXT.JS + EXPRESS =====

// Middleware que passa todas as rotas não-API para o Next.js
// Qualquer rota que não seja /api/* será processada pelo Next.js (páginas React)
app.use((req, res) => {
  return handle(req, res); // delega ao Next para servir páginas, assets, etc.
});

// ===== INICIALIZAÇÃO DO SERVIDOR =====

const PORT = process.env.PORT || 3000; // usa a porta definida em env ou, se não existir, usa 3000 por defeito

// Prepara o Next.js e depois inicia o servidor Express
nextApp.prepare().then(() => {
  app.listen(PORT, () => {
    console.log(
      `🚀 Servidor Next.js + Express a correr em http://localhost:${PORT}`
    ); // mensagem no console quando o servidor sobe
    console.log(`📡 API disponível em http://localhost:${PORT}/api/tarefas`);
  });
});