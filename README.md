# API da Champions League - Node.js & Express

Este projeto é uma **API para informações da Champions League**, construída com **Node.js** e **Express**. Permite consultar dados sobre partidas, times, jogadores e estatísticas.

---

## 📝 Funcionalidades

- Consultar todos os times participantes da Champions League
- Listar partidas e resultados
- Detalhes de jogadores por time
- Estatísticas gerais da competição
- Endpoints estruturados de forma RESTful

---

## 💻 Tecnologias

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [npm](https://www.npmjs.com/)
- (Opcional) Banco de dados, se necessário (ex.: MongoDB ou PostgreSQL)

---

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/nataliapaulinobat/API-da-Champions--League--com--Node.js--Express.git
Entre na pasta do projeto:

cd API-da-Champions--League--com--Node.js--Express


Instale as dependências:

npm install


Crie um arquivo .env (se houver variáveis de ambiente, como porta ou tokens):

PORT=3000


Inicie a aplicação:

npm start


A API estará rodando em http://localhost:3000.

🛠️ Endpoints (Exemplos)
Método	Endpoint	Descrição
GET	/teams	Lista todos os times
GET	/matches	Lista todas as partidas
GET	/players/:teamId	Lista jogadores de um time
GET	/statistics	Estatísticas gerais da competição

⚠️ Ajuste os endpoints de acordo com as rotas reais do seu projeto.

📦 Estrutura do Projeto
API-da-Champions--League--com--Node.js--Express/
│
├── node_modules/           # Dependências do projeto
├── routes/                 # Arquivos de rotas da API
├── controllers/            # Lógica dos endpoints
├── models/                 # Modelos de dados (se houver)
├── .env                    # Variáveis de ambiente
├── package.json            # Configuração do projeto e dependências
└── server.js               # Arquivo principal da aplicação

🤝 Contribuição

Faça um fork do projeto

Crie uma branch com a feature (git checkout -b feature/nova-feature)

Faça commit das suas alterações (git commit -m 'Adiciona nova feature')

Envie para o branch original (git push origin feature/nova-feature)

Abra um Pull Request

📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

👩‍💻 Autor

Natália Paulino



