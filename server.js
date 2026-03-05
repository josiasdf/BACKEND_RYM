 // Importa o framework Express
const express = require("express");

// Importa o CORS
const cors = require("cors");

// Importa a conexão e o model Usuario (Atualizado para o novo banco)
const { sequelize, Usuario } = require("./Banco"); 

// Cria a aplicação Express
const app = express();

// ============================
// MIDDLEWARES
// ============================

app.use(cors());
app.use(express.json());

// Porta do servidor
const PORT = 3000;

// ============================
// GET – LISTAR TODOS OS USUÁRIOS
// ============================

app.get("/usuario", async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.status(200).json(usuarios);
  } catch (error) {
    console.error("Erro no GET /usuarios:", error);
    res.status(500).json({ erro: "Erro ao buscar usuários" });
  }
});

// ============================
// GET – BUSCAR POR ID
// ============================

app.get("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.status(200).json(usuario);
  } catch (error) {
    console.error("Erro no GET /usuarios/:id:", error);
    res.status(500).json({ erro: "Erro ao buscar usuário" });
  }
});

// ============================
// POST – CRIAR USUÁRIO
// ============================

app.post("/usuario", async (req, res) => {
  try {
    // Agora recebemos apenas os campos que existem na nova tabela
    const { nome, email, senha } = req.body;

    const novoUsuario = await Usuario.create({
      nome,
      email,
      senha_hash: senha, // Mapeamos 'senha' para a coluna 'senha_hash' do banco
    });

    res.status(201).json(novoUsuario);
  } catch (error) {
    console.error("Erro no POST /usuarios:", error);
    res.status(500).json({ erro: "Erro ao criar usuário" });
  }
});

// ============================
// PUT – ATUALIZAR USUÁRIO
// ============================

app.put("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email, senha } = req.body;

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    // Atualiza apenas os campos enviados
    if (nome) usuario.nome = nome;
    if (email) usuario.email = email;
    if (senha) usuario.senha_hash = senha;

    await usuario.save();

    res.status(200).json(usuario);
  } catch (error) {
    console.error("Erro no PUT /usuarios/:id:", error);
    res.status(500).json({ erro: "Erro ao atualizar usuário" });
  }
});

// ============================
// DELETE – EXCLUIR USUÁRIO
// ============================

app.delete("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    await usuario.destroy();

    res.status(200).json({ mensagem: "Usuário excluído com sucesso" });
  } catch (error) {
    console.error("Erro no DELETE /usuarios/:id:", error);
    res.status(500).json({ erro: "Erro ao excluir usuário" });
  }
});

// ============================
// INICIALIZAÇÃO DO SERVIDOR
// ============================

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});