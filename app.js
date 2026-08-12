const express = require("express");
const exphbs = require("express-handlebars");
const sequelize = require("./config/bd");
const Filme = require("./models/filme.model");
const Artista = require("./models/artista.model");
const methodOverride = require("method-override");

const app = express();
//npm install method-override
app.use(methodOverride("_method"));

// Middleware para formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configurando Handlebars
app.engine("handlebars", exphbs.engine({ defaultLayout: false }));

app.set("view engine", "handlebars");

// Rota GET - Página inicial
app.get("/", (req, res) => {
  res.render("home", {
    titulo: "Página Inicial",
  });
});

// Rota GET - Listar filmes
app.get("/filmes", async (req, res) => {
  const filmes = await Filme.findAll({ raw: true });
  res.render("filmes", { filmes });
});

// Rotas para Artistas
// Rota GET - Listar artistas
app.get("/artistas", async (req, res) => {
  const artistas = await Artista.findAll({ raw: true });
  res.render("artistas", { artistas });
});

// Rota GET - Formulário de cadastro de artista
app.get("/artistas/cadastrar", (req, res) => res.render("cadastrarArtista"));

// Rota POST - Cadastrar artista
app.post("/artistas", async (req, res) => {
  const { nome, anoDeNascimento, foto, emAtividade } = req.body;

  await Artista.create({
    nome,
    anoDeNascimento: anoDeNascimento || null,
    foto: foto || null,
    emAtividade:
      emAtividade === "on" || emAtividade === "true" || emAtividade === true,
  });

  res.redirect("/artistas");
});

// Rota GET - Detalhar artista
app.get("/artistas/:id", async (req, res) => {
  const id = req.params.id;
  const artista = await Artista.findByPk(id, { raw: true });
  if (!artista) return res.redirect("/artistas");
  res.render("detalharArtista", { artista });
});

// Rota GET - Formulário de edição de artista
app.get("/artistas/:id/editar", async (req, res) => {
  const id = req.params.id;
  const artista = await Artista.findByPk(id, { raw: true });
  if (!artista) return res.redirect("/artistas");
  res.render("editarArtista", { artista });
});

// Rota PUT - Atualizar artista
app.put("/artistas/:id", async (req, res) => {
  const id = req.params.id;
  const { nome, anoDeNascimento, foto, emAtividade } = req.body;

  const artista = await Artista.findByPk(id);
  if (!artista) return res.redirect("/artistas");

  artista.nome = nome;
  artista.anoDeNascimento = anoDeNascimento || null;
  artista.foto = foto || null;
  artista.emAtividade =
    emAtividade === "on" || emAtividade === "true" || emAtividade === true;
  await artista.save();

  res.redirect("/artistas");
});

// Rota DELETE - Excluir artista
app.delete("/artistas/:id", async (req, res) => {
  const id = req.params.id;
  const artista = await Artista.findByPk(id);
  if (artista) await artista.destroy();
  res.redirect("/artistas");
});

// Rota GET - Formulário de cadastro
app.get("/filmes/cadastrar", (req, res) => res.render("cadastrarFilme"));

// Rota POST - Cadastrar filme
app.post("/filmes", async (req, res) => {
  const nome = req.body.nome;
  const ano = req.body.ano;

  await Filme.create({
    nome: nome,
    ano: ano,
  });

  res.redirect("/filmes");
});

app.get("/filmes/:id/editar", async (req, res) => {
  const id = req.params.id;
  const filme = await Filme.findByPk(id, { raw: true });
  res.render("editarFilme", { filme });
});

app.put("/filmes/:id", async (req, res) => {
  const id = req.params.id;
  const nome = req.body.nome;
  const ano = req.body.ano;

  const filme = await Filme.findByPk(id);

  filme.nome = nome;
  filme.ano = ano;
  await filme.save();

  res.redirect("/filmes");
});

app.delete("/filmes/:id", async (req, res) => {
  const id = req.params.id;
  const filme = await Filme.findByPk(id);
  await filme.destroy();
  res.redirect("/filmes");
});

async function conectarBD() {
  try {
    await sequelize.sync();
    console.log("Conexão com o banco de dados estabelecida com sucesso!");
  } catch (erro) {
    console.error("Erro ao conectar:", erro);
  }
}

conectarBD();

// Inicializando servidor
app.listen(3000, () => {
  console.log("Servidor executando em http://localhost:3000");
});
