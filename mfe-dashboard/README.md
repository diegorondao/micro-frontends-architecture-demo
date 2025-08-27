# mfe-dashboard README.md

# Micro-Frontend Dashboard

## 📋 Sobre o Projeto

O **mfe-dashboard** é um microfrontend que exibe um painel de controle com widgets interativos. Ele é parte do projeto **Micro-Frontends Demo**, que demonstra a arquitetura de micro-frontends utilizando React e Single-SPA.

## 🛠️ Tecnologias Utilizadas

- **React 18+**
- **JavaScript (ES6+)**
- **Webpack 5**

## 🚀 Instalação e Setup

### Pré-requisitos

- Node.js 16+
- npm

### 1. Clone o repositório

Se você ainda não fez isso, clone o repositório principal:

```bash
git clone https://github.com/diegorondao/micro-frontends-demo.git
cd micro-frontends-demo/mfe-dashboard
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o microfrontend

```bash
npm start
```

Acesse [http://localhost:9001](http://localhost:9001) para visualizar o painel de controle.

## 📁 Estrutura de Diretórios

```
mfe-dashboard/
├── public/
│   └── index.html      # HTML principal do microfrontend
├── src/
│   ├── components/
│   │   └── DashboardWidget.jsx  # Componente do widget do painel
│   ├── App.jsx         # Componente principal do microfrontend
│   └── index.js        # Ponto de entrada do microfrontend
├── package.json         # Metadados e dependências
└── webpack.config.js    # Configuração do Webpack
```

## 📚 Funcionalidades

- **Widgets Interativos**: Exibe informações dinâmicas em formato de widgets.
- **Integração com Single-SPA**: Carregamento dinâmico e orquestração com outros microfrontends.

## 🤝 Como Contribuir

1. Fork o projeto
2. Crie uma branch para sua feature
   ```bash
   git checkout -b feature/nova-funcionalidade
   ```
3. Desenvolva sua feature seguindo os padrões do projeto
4. Execute os testes
5. Commit e push
   ```bash
   git commit -m "feat: adiciona nova funcionalidade"
   git push origin feature/nova-funcionalidade
   ```
6. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.