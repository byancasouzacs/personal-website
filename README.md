# 🎨 Portfólio de Byanca Souza

Um site portfólio moderno e responsivo desenvolvido em **React + TypeScript + Vite**, apresentando informações pessoais, trajetória acadêmica, habilidades técnicas e projetos realizados em disciplinas do curso de Sistemas de Informação.

## 🌐 Visualizar Online

O site é publicado como **Static Site** (SSG) e pode ser acessado em:
```
http://www.cin.ufpe.br/~seu-usuario/
```

## ✨ Características

### Páginas Implementadas

- **🏠 Página Inicial**: Apresentação pessoal com foto de perfil, formação acadêmica, áreas de interesse e formas de contato
- **📋 Página Sobre**: Trajetória acadêmica completa, interesses em tecnologia, habilidades técnicas, objetivos profissionais e idiomas
- **🎯 Página Portfólio**: Apresentação de projetos desenvolvidos com:
  - **Alerta Campus (CAD)**: Aplicativo de segurança do campus
  - **O Pesadelo de Jack (IP)**: Jogo 2D educativo com protótipos

### Recursos Técnicos

✅ **Single Page Application (SPA)** - Navegação fluida sem recarregar página  
✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile  
✅ **UI/UX Profissional** - Componentes elegantes com efeitos hover interativos  
✅ **Performance Otimizada** - Build minificado e otimizado com Vite  
✅ **TypeScript** - Código tipado para maior segurança  
✅ **CSS Moderno** - Grid, flexbox e animações suaves  

## 🚀 Como Executar Localmente

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/byancasouzacs/personal-website.git
cd personal-website
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:5173
```

## 📦 Build para Produção

Para gerar os arquivos estáticos prontos para publicação:

```bash
npm run build
```

Os arquivos compilados estarão na pasta `/dist/` pronto para ser publicado em um servidor web estático.

## 🏗️ Estrutura do Projeto

```
personal-website/
├── src/
│   ├── pages/
│   │   ├── HomePage.tsx      # Página inicial
│   │   ├── AboutPage.tsx     # Página sobre
│   │   └── PortfolioPage.tsx # Página de portfólio
│   ├── App.tsx              # Componente principal com roteamento
│   ├── App.css              # Estilos globais
│   ├── main.tsx             # Entry point
│   └── index.css            # CSS base
├── public/
│   ├── foto_byanca.jpeg     # Foto de perfil
│   ├── foto_cad.jpeg        # Protótipo CAD
│   ├── foto_ip1.jpeg        # Protótipo IP 1
│   ├── foto_ip2.jpeg        # Protótipo IP 2
│   └── icons.svg            # Ícones
├── dist/                    # Build de produção (gerado)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 💻 Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript 6.0
- **Build Tool**: Vite 8.0
- **Styling**: CSS3 (Flexbox, Grid, Animações)
- **Linting**: ESLint

## 🎨 Design

### Paleta de Cores

- **Primário**: #0066cc (Azul)
- **Secundário**: #00cc99 (Verde água)
- **Background**: #f8f9fa (Cinza claro)
- **Texto**: #1a1a1a (Preto)

### Componentes

- **Navigation**: Menu com botões ativos
- **Hero Section**: Foto circular com shadow
- **Cards**: Projeto com imagem, descrição e links
- **Badge**: Identificação de disciplina
- **Buttons**: Links para repositórios e redes sociais

## 📋 Funcionalidades

### Página Inicial
- Foto de perfil circular
- Apresentação pessoal
- Informações de formação
- Áreas de interesse
- Múltiplos canais de contato (Email, WhatsApp, LinkedIn, GitHub)

### Página Sobre
- Trajetória acadêmica detalhada
- Interesses em tecnologia
- Habilidades técnicas organizadas por categoria
- Objetivos profissionais
- Idiomas falados

### Página Portfólio
- **Projeto 1 - Alerta Campus (CAD)**
  - Foto do protótipo centralizada e circular
  - Descrição completa do objetivo e solução
  - Tecnologias utilizadas
  - Aprendizados do projeto
  - Link para repositório GitHub

- **Projeto 2 - O Pesadelo de Jack (IP)**
  - Galeria com 2 imagens dos protótipos
  - Descrição detalhada do jogo
  - Tecnologias (Python, Pygame, POO)
  - Aprendizados e desafios
  - Badge destacando 1º lugar da disciplina
  - Link para repositório GitHub

## 📱 Responsividade

- **Desktop**: Layout otimizado para telas de 1920px+
- **Tablet**: Ajustes para telas de 768px - 1024px
- **Mobile**: Layout adaptado para telas menores de 480px

## 🔗 Links Importantes

- **Repositório**: [GitHub](https://github.com/byancasouzacs/personal-website)
- **LinkedIn**: [Byanca Souza](https://www.linkedin.com/in/byancasouzas/)
- **GitHub**: [byancasouzacs](https://github.com/byancasouzacs)
- **Email**: bhcs@cin.ufpe.br

## 💡 Projetos Apresentados

### Alerta Campus
**Disciplina**: Concepção de Artefatos Digitais (CAD)  
**Objetivo**: Aumentar a segurança da comunidade acadêmica  
**Repositório**: https://github.com/anaclarays/alerta-campus

### O Pesadelo de Jack
**Disciplina**: Introdução à Programação (IP)  
**Objetivo**: Desenvolveu jogo 2D educativo com Python  
**Conquista**: 🏆 1º lugar na disciplina  
**Repositório**: https://github.com/jaikarla/O-pesadelo-de-Jack

## 📞 Contato

- **Email**: bhcs@cin.ufpe.br
- **WhatsApp**: +55 81 97106-3838
- **LinkedIn**: [Byanca Souza](https://www.linkedin.com/in/byancasouzas/)
- **GitHub**: [@byancasouzacs](https://github.com/byancasouzacs)

## 📄 Licença

Este projeto é de uso pessoal como portfólio académico.

---

**Desenvolvido com ❤️ por Byanca Souza**  
Universidade Federal de Pernambuco - Centro de Informática (UFPE/CIn)  
2025
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
