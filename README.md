# Micro-Frontends Architecture Demo

[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://react.dev/)
[![Single-SPA](https://img.shields.io/badge/Single--SPA-6.0+-orange.svg)](https://single-spa.js.org/)
[![Webpack](https://img.shields.io/badge/Webpack-5+-blue.svg)](https://webpack.js.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Micro-Frontends Architecture Demo** é uma implementação de referência de uma arquitetura moderna de micro-frontends utilizando React, Single-SPA e Webpack 5 (Module Federation).

## 📋 Sobre o Projeto

Este projeto demonstra como construir uma aplicação frontend escalável, independente e de fácil manutenção, utilizando o padrão de micro-frontends. Cada microfrontend é um projeto isolado, com deploy e ciclo de vida próprios, orquestrados por um root container.

### 🎯 Diferenciais Técnicos

- **Orquestração com Single-SPA**: Carregamento dinâmico e isolamento de microfrontends
- **Module Federation (Webpack 5)**: Compartilhamento de dependências e código entre apps
- **Desenvolvimento Independente**: Cada microfrontend pode ser desenvolvido e publicado separadamente
- **Padronização de UI**: Possibilidade de compartilhar design system entre microfrontends
- **Hot Reload**: Experiência de desenvolvimento fluida

### 🏗️ Arquitetura do Projeto

```
┌─────────────────────────────────────────────────────────────┐
│                        mfe-root                            │
│  Orquestrador principal (Single-SPA)                       │
└─────────────────────────────────────────────────────────────┘
		   │                │                  │
 ┌─────────┴───────┐ ┌──────┴────────┐ ┌───────┴────────┐
 │   mfe-header    │ │ mfe-dashboard │ │  mfe-profile   │
 │ Cabeçalho global│ │ Dashboard     │ │ Perfil usuário │
 └─────────────────┘ └───────────────┘ └────────────────┘
```

### 📁 Estrutura de Diretórios

```
micro-frontends-demo/
├── mfe-root/         # Orquestrador principal (Single-SPA)
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── webpack.config.js
├── mfe-header/       # Microfrontend: Header
├── mfe-dashboard/    # Microfrontend: Dashboard
├── mfe-profile/      # Microfrontend: Profile
└── README.md
```

## 🛠️ Tecnologias e Bibliotecas

- **React 18+**
- **Single-SPA**
- **Webpack 5 (Module Federation)**
- **JavaScript (ES6+)**

## 🚀 Instalação e Setup

### Pré-requisitos

- Node.js 16+
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/diegorondao/micro-frontends-demo.git
cd micro-frontends-demo
```

### 2. Instale as dependências de cada microfrontend

```bash
cd mfe-root
npm install

cd ../mfe-header
npm install

cd ../mfe-dashboard
npm install

cd ../mfe-profile
npm install
```

### 3. Inicie cada microfrontend

Em terminais separados, execute:

```bash
# No diretório de cada microfrontend:
npm start
```

### 4. Acesse a aplicação

Acesse [http://localhost:9000](http://localhost:9000) para visualizar a aplicação integrada.

## 📚 Exemplos de Uso

### Acessando a aplicação

1. Inicie todos os microfrontends e o mfe-root conforme instruções acima.
2. Acesse [http://localhost:9000](http://localhost:9000) no navegador.

### Estrutura de Commits

```
feat: adiciona microfrontend de perfil
fix: corrige integração do header
docs: atualiza documentação do projeto
refactor: refatora orquestrador mfe-root
```

## 🤝 Como Contribuir

1. Fork o projeto
2. Crie uma branch para sua feature

```bash
git checkout -b feature/nova-feature
```

3. Desenvolva sua feature seguindo os padrões do projeto
4. Execute os testes (se aplicável)
5. Commit e push

```bash
git commit -m "feat: adiciona nova feature"
git push origin feature/nova-feature
```

6. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.