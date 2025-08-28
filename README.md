# RickAPI

API em Node.js + Express + Mongoose que consome `https://rickandmortyapi.com/` para salvar e listar personagens no MongoDB.

## Requisitos
- Node.js 18+
- MongoDB (local ou Atlas)

## Configuração
1. Instale as dependências na raiz do repositório (há um único `package.json`):
   ```bash
   npm install
   ```
2. Defina a variável de ambiente do MongoDB:
   - Windows PowerShell:
     ```bash
     $env:MONGO_URI="mongodb://127.0.0.1:27017/rick"
     ```
   - Linux/macOS (bash/zsh):
     ```bash
     export MONGO_URI="mongodb://127.0.0.1:27017/rick"
     ```

## Executando
Na pasta `rickAPI/`:
```bash
node ./rick.js
```
A API sobe em `http://localhost:3000`.

## Endpoints
- POST `/:id` — busca um personagem da API externa pelo id e salva no MongoDB.
  - Exemplo (id 1):
    ```bash
    curl -X POST http://localhost:3000/1
    ```
  - Resposta 200 (exemplo):
    ```json
    {
      "_id": "...",
      "id": 1,
      "name": "Rick Sanchez",
      "status": "Alive",
      "species": "Human",
      "gender": "Male",
      "location": "Citadel of Ricks"
    }
    ```

- GET `/` — lista todos os personagens salvos.
  - Exemplo:
    ```bash
    curl http://localhost:3000/
    ```

- DELETE `/:id` — remove um personagem pelo `_id` do MongoDB (não é o id da API externa!).
  - Exemplo:
    ```bash
    curl -X DELETE http://localhost:3000/66f0c0c2a3b4e6...
    ```

## Estrutura
- `rick.js`: bootstrap do servidor e conexão MongoDB.
- `routes/rickRoutes.js`: rotas Express.
- `controllers/rickController.js`: regras de negócio.
- `services/rickService.js`: integração com API Rick and Morty.
- `models/rickModel.js`: schema Mongoose.

## Notas
- Garanta que `MONGO_URI` esteja definida antes de iniciar.
- Para `DELETE`, use o `_id` retornado pelo MongoDB ao salvar o documento.
