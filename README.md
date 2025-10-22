# Projeto Smart Tutor - Aplicação Front-end (Cliente)

Esta é a interface de usuário (front-end) do projeto Smart Tutor, desenvolvida como uma Single Page Application (SPA). O objetivo desta aplicação é coletar os dados do usuário, suas aspirações e o currículo acadêmico do curso desejado, enviando essas informações para a API de back-end para análise.

## 🚀 Tecnologias Utilizadas

* **[React.js](https://react.dev/)**: Biblioteca principal para a construção da interface de usuário.
* **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS "utility-first" para estilização rápida e responsiva.
* **[Axios](https://axios-http.com/)**: Cliente HTTP para realizar as requisições à nossa API back-end.

## ✨ Funcionalidades

* **Formulário Dinâmico**: Coleta de dados do usuário, incluindo nome, idade, objetivos e informações acadêmicas.
* **Upload de Arquivo**: Interface para o usuário enviar o PDF do currículo do curso.
* **Comunicação com API**: Envia todos os dados do formulário e o arquivo PDF para o back-end usando `multipart/form-data`.
* **Feedback ao Usuário**: Exibe estados de "Carregando..." (loading) durante a análise da IA.
* **Recebimento e Download do Relatório**: Recebe o relatório (PDF) gerado pela API como um `blob` e inicia o download automático no navegador do usuário.
* **Tratamento de Erros**: Exibe mensagens de erro caso a API falhe em processar a solicitação.

## ⚙️ Como Executar

1.  **Navegue até a pasta**
    ```bash
    cd vocacao_curriculo_front
    ```

2.  **Instale as dependências**
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento**
    ```bash
    npm run dev
    ```

A aplicação estará disponível em `http://localhost:3000`.

## 📡 Conexão com o Back-end

Este front-end está configurado para se comunicar com a API back-end que deve estar rodando em `http://localhost:5000`. Certifique-se de que o servidor back-end esteja em execução para que o formulário funcione corretamente.