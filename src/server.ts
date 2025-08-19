
import "dotenv/config";
import express from "express";
import router from "./routes";

const app = express();
const port = process.env.PORT || 3333;

app.use(express.json());

// Agora todas as rotas terão o prefixo /api
app.use("/api", router);

app.listen(port, () => {
  console.log(`⚽ server running at http://localhost:${port}`);
});
