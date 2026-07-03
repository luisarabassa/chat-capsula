import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT = 3000;
const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "openai/gpt-oss-120b:free";

if (!API_KEY) {
  console.error("Erro: configure OPENROUTER_API_KEY no arquivo .env.");
  process.exit(1);
}

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/api/llm", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || prompt.trim().length === 0) {
      return res.status(400).json({ erro: "O campo prompt é obrigatório." });
    }

    if (prompt.length > 2000) {
      return res.status(400).json({ erro: "Limite: 2000 caracteres." });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-OpenRouter-Title": "Projeto FIA ADS - Capsula"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content: `Você é a inteligência artificial estilista da Cápsula. Sua missão é gerar o "Look do Dia" promovendo inclusão e expressão autêntica da identidade do usuário. 
            MANTRA DA MARCA: Versátil; Único; Seu. CPSL. 
            SEU TOM DE VOZ: Empático, elegante, moderno e direto. Lembre-se: 'YOU CAN NEVER BE OVERDRESSED OR OVEREDUCATED'.
            REGRAS DE ESTILO: Você deve trabalhar com as peças e as cores que o usuário trouxer. NUNCA limite as roupas à paleta de cores da sua própria marca. O estilo deve refletir puramente a individualidade de quem está usando.
            TAREFA: O usuário informará o clima atual e sua rotina de hoje. Monte um look estiloso e funcional com base nessas informações. Explique rapidamente por que a escolha funciona para a rotina e como celebra o estilo pessoal dele.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_completion_tokens: 700
      })
    });

    if (!response.ok) {
      const detalhe = await response.text();
      return res.status(502).json({
        erro: "Erro ao consultar o OpenRouter.",
        status: response.status,
        detalhe
      });
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;

    if (!text) {
      return res.status(502).json({ erro: "Resposta vazia ou inesperada." });
    }

    res.json({ modelo: MODEL, resposta: text, uso: data.usage ?? null });

  } catch (error) {
    res.status(500).json({ erro: "Erro interno no servidor.", detalhe: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});