# 📄 Formulário de Orçamento — Infoserviços Tecnologias

Aplicação web para geração de propostas comerciais e orçamentos profissionais, desenvolvida com React + Vite + Tailwind CSS.

---

## ✨ Funcionalidades

- **Cabeçalho da empresa** com nome, endereço, telefone e serviços prestados
- **Dados do cliente** — nome e data de emissão
- **Tabela de itens** — adicione, edite e remova serviços, peças ou softwares com seus respectivos valores
- **Campo de descrição** — texto livre para detalhar os serviços, prazos e condições
- **Cálculo automático** de subtotal, desconto e total final
- **Salvar orçamento** no navegador via `localStorage` (persiste ao fechar e reabrir)
- **Novo orçamento** com limpeza completa dos dados
- **Geração de PDF** otimizada via impressão do navegador (`Ctrl+P`)
- **Toast de confirmação** animado ao salvar

---

## 🚀 Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- npm (incluso com o Node.js)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/euzebionp/formulario-Or-amento-Infoservi-os.git

# Entre na pasta do projeto
cd formulario-Or-amento-Infoservi-os

# Instale as dependências
npm install
```

### Iniciando o servidor de desenvolvimento

```bash
npm run dev
```

Acesse em: **http://localhost:5173**

### Build para produção

```bash
npm run build
```

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| [React](https://react.dev/) | 18 | Interface do usuário |
| [Vite](https://vitejs.dev/) | 6 | Bundler e servidor de dev |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Estilização utilitária |
| [Lucide React](https://lucide.dev/) | — | Ícones |

---

## 📁 Estrutura do projeto

```
formulario-orcamento/
├── src/
│   ├── main.jsx        # Ponto de entrada React
│   └── index.css       # Estilos globais + diretivas Tailwind
├── orcamento.jsx       # Componente principal da aplicação
├── index.html          # HTML raiz
├── vite.config.js      # Configuração do Vite
├── tailwind.config.js  # Configuração do Tailwind CSS
├── postcss.config.js   # Configuração do PostCSS
├── package.json        # Dependências e scripts
└── .gitignore
```

---

## 🖨️ Gerar PDF

1. Preencha todos os campos do orçamento
2. Clique no botão **"Gerar PDF"** (canto inferior direito)
3. Na janela de impressão, selecione **"Salvar como PDF"**
4. Escolha o destino e salve

> O layout é otimizado para impressão: campos de formulário são ocultados e a descrição dos serviços aparece como texto formatado com borda lateral azul.

---

## 💾 Salvamento de dados

Os dados do orçamento são salvos automaticamente no `localStorage` do navegador ao clicar em **"Salvar"**. Ao reabrir a aplicação, o último orçamento preenchido é carregado automaticamente.

Para iniciar um novo orçamento do zero, clique em **"Novo Orçamento"**.

---

## 👤 Autor

**Euzébio Olivertino** — Infoserviços Tecnologias  
📍 Alameda Jacarandás 23, Parque das Árvores, Nova Ponte - MG  
📞 (34) 99863-2929

---

> *Marketing Digital | Criação de Sites | Gestão de Automações | Soluções em Tecnologia*
