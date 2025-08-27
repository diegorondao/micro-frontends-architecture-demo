# mfe-header/README.md

# Micro-Frontend Header

Este documento fornece informações sobre o microfrontend de cabeçalho (`mfe-header`) da aplicação de micro-frontends.

## 📋 Sobre o Projeto

O **mfe-header** é um microfrontend responsável pela exibição do cabeçalho de navegação da aplicação. Ele é desenvolvido de forma independente e pode ser integrado com outros microfrontends utilizando Single-SPA.

## 🛠️ Tecnologias e Bibliotecas

- **React 18+**
- **JavaScript (ES6+)**

## 🚀 Instalação e Setup

### Pré-requisitos

- Node.js 16+
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/diegorondao/micro-frontends-demo.git
cd micro-frontends-demo/mfe-header
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o microfrontend

```bash
npm start
```

Acesse [http://localhost:9001](http://localhost:9001) para visualizar o cabeçalho em funcionamento.

## 📁 Estrutura de Diretórios

```
mfe-header/
├── public/
│   └── index.html      # HTML principal para o microfrontend de cabeçalho
├── src/
│   ├── components/
│   │   └── Header.jsx  # Componente de cabeçalho
│   ├── App.jsx         # Componente principal do microfrontend
│   └── index.js        # Ponto de entrada do microfrontend
├── package.json         # Metadados e dependências do microfrontend
└── webpack.config.js    # Configuração do Webpack
```

## 📚 Funcionalidades

- **Cabeçalho de Navegação**: Exibe links de navegação para diferentes seções da aplicação.
- **Integração com Single-SPA**: Carregamento dinâmico do microfrontend no aplicativo principal.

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