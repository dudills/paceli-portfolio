# Eduardo Paceli — portfólio profissional

Site pessoal em português e inglês, com trajetória em Analytics, Business Intelligence
e Data Strategy. Desenvolvido com React, TypeScript, Vite e CSS.

## Executar localmente

Requer Node.js 22.12+ (ou 24 LTS) e npm.

```sh
npm ci
npm run dev
```

Abra http://127.0.0.1:5173. Para gerar e conferir a versão de produção:

```sh
npm run build
npm run preview
```

O resultado fica em `dist/`, com caminhos preparados para domínio próprio.

## Editar o conteúdo

- `src/content.ts`: experiências, habilidades e suas traduções.
- `src/App.tsx`: apresentação, formação e navegação.
- `src/styles.css`: identidade visual e layout responsivo.
- `public/eduardo-paceli.jpg`: foto do perfil. Substitua mantendo o nome para atualizar.
- `public/icons/`: ícones locais das ferramentas.

As experiências começam recolhidas; as habilidades têm texto sempre visível.
A seleção de idioma preserva as experiências abertas.
O contato usa e-mail e LinkedIn, sem backend ou formulário.

## Verificação

```sh
npm test
```

Os testes Playwright usam o Google Chrome instalado. Para uma instalação sem Chrome,
instale o Chrome via `npx playwright install chrome` ou adapte o projeto para Chromium.
Cobrem tradução, expansores, teclado, carregamento de imagens, responsividade e
acessibilidade automática com axe-core.

## Publicação

O projeto é estático. A configuração de hosting, domínio e mensuração será feita
em uma etapa posterior. Nenhuma credencial é necessária para executar o site.
