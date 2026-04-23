# 📁 API de Gerenciamento de Arquivos

API simples desenvolvida com Node.js e Express para criação e remoção de arquivos.

---

## 🚀 Funcionalidades

* ✅ Criar arquivo
* ✅ Deletar arquivo

---

## 🛠️ Tecnologias

* Node.js
* Express

---

## 📦 Instalação

```bash
npm install
```

---

## ▶️ Executar o projeto

```bash
node app.js
```

Servidor rodando em:

```
http://localhost:3000
```

---

## 📌 Rotas

### 📥 Criar arquivo

```http
POST /files
```

### Body (JSON)

```json
{
  "name": "teste.txt",
  "content": "Olá mundo"
}
```

---

### 🗑️ Deletar arquivo

```http
DELETE /files/:name
```

### Exemplo:

```http
DELETE /files/teste.txt
```

---

## 🧪 Testando (PowerShell)

### Criar arquivo

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/files" -Method POST -ContentType "application/json" -Body '{"name":"teste.txt","content":"Olá mundo"}'
```

---

### Deletar arquivo

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/files/teste.txt" -Method DELETE
```

---

## 📁 Estrutura do Projeto

```
📦 TF - DW - Aula 08
 ┣ 📂 app
 ┃ ┗ 📂 Controllers
 ┣ 📂 routes
 ┣ 📂 storage
 ┣ 📄 app.js
 ┣ 📄 package.json
 ┗ 📄 README.md
```

---

## 💡 Observação

A pasta `node_modules` não está incluída no repositório.
Execute `npm install` para instalar as dependências.

---

## 👨‍💻 Autor

Desenvolvido por Weslley Lucas
