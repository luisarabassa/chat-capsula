# Cápsula - Chat Gerador de Look do Dia

## Objetivo do Projeto

Inteligência artificial auxiliar da **Cápsula**, uma plataforma focada em moda inteligente e guarda-roupas cápsula. O sistema atua como uma estilista virtual com uma finalidade clara: auxiliar o usuário a montar um "Look do Dia" assertivo e sofisticado.

O sistema recebe os dados de clima e a rotina diária do usuário e, utilizando o modelo via OpenRouter com um prompt de sistema direcionado, entrega uma recomendação estruturada. A IA avalia a usabilidade, o conforto e a adequação aos diferentes ambientes do dia, sugerindo combinações que promovam a inclusão e a expressão autêntica da identidade do usuário, refletindo o tom elegante da marca.

## Como instalar, configurar a chave e executar

1. No terminal, navegue até a pasta do projeto e execute `npm install` para instalar as dependências necessárias para o back-end (Express, Cors e Dotenv).
2. Crie um arquivo chamado `.env` na raiz do projeto.
3. Insira sua chave do OpenRouter no arquivo `.env` seguindo exatamente o formato: `OPENROUTER_API_KEY=sua_chave_aqui` (sem espaços ou aspas).
4. No terminal, execute `npm start` para inicializar o servidor local.
5. Acesse no navegador a interface da aplicação: `http://localhost:3000`.
