 const { Sequelize, DataTypes } = require("sequelize");

// ==========================================
// CONEXÃO COM O BANCO DE DADOS
// ==========================================
const sequelize = new Sequelize("banco_RYM", "postgres", "2020", {
  host: "localhost",
  dialect: "postgres",
});

// Teste de conexão
sequelize.authenticate()
  .then(() => {
    console.log("Conexão com o banco de dados realizada com sucesso.");
  })
  .catch((error) => {
    console.error("Erro ao conectar ao banco de dados:", error);
  });

// ==========================================
// 1. MODELO: Usuário
// ==========================================
const Usuario = sequelize.define(
  "Usuario",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    nome: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    senha_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    data_criacao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "usuarios",
    timestamps: false,
  }
);

// ==========================================
// 2. MODELO: Registro de Humor
// ==========================================
const RegistroHumor = sequelize.define(
  "RegistroHumor",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nivel: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 },
    },
    data_registro: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  { tableName: "registros_humor", timestamps: false }
);

// ==========================================
// 3. MODELO: Registro do Diário
// ==========================================
const RegistroDiario = sequelize.define(
  "RegistroDiario",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    conteudo: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    data_criacao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  { tableName: "registros_diario", timestamps: false }
);

// ==========================================
// 4. MODELO: Etiquetas (Tags)
// ==========================================
const Etiqueta = sequelize.define(
  "Etiqueta",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
  },
  { tableName: "etiquetas", timestamps: false }
);

// ==========================================
// 5. MODELO: Sessões de Respiração
// ==========================================
const SessaoRespiracao = sequelize.define(
  "SessaoRespiracao",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    duracao_minutos: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    data_conclusao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  { tableName: "sessoes_respiracao", timestamps: false }
);

// ==========================================
// 6. RELACIONAMENTOS (Chaves Estrangeiras)
// ==========================================

// Usuário <-> Humor (1 para N)
Usuario.hasMany(RegistroHumor, { foreignKey: "usuario_id", onDelete: 'CASCADE' });
RegistroHumor.belongsTo(Usuario, { foreignKey: "usuario_id" });

// Usuário <-> Diário (1 para N)
Usuario.hasMany(RegistroDiario, { foreignKey: "usuario_id", onDelete: 'CASCADE' });
RegistroDiario.belongsTo(Usuario, { foreignKey: "usuario_id" });

// Usuário <-> Respiração (1 para N)
Usuario.hasMany(SessaoRespiracao, { foreignKey: "usuario_id", onDelete: 'CASCADE' });
SessaoRespiracao.belongsTo(Usuario, { foreignKey: "usuario_id" });

// Diário <-> Etiquetas (N para N - Tabela Intermediária)
const DiarioEtiqueta = sequelize.define("DiarioEtiqueta", {}, { tableName: "diario_etiquetas", timestamps: false });
RegistroDiario.belongsToMany(Etiqueta, { through: DiarioEtiqueta, foreignKey: "registro_diario_id" });
Etiqueta.belongsToMany(RegistroDiario, { through: DiarioEtiqueta, foreignKey: "etiqueta_id" });

// ==========================================
// EXPORTAÇÃO
// ==========================================
module.exports = {
  sequelize,
  Usuario,
  RegistroHumor,
  RegistroDiario,
  Etiqueta,
  SessaoRespiracao
};