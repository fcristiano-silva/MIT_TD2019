# GZH Living Feed — v1

Front-end funcional (dados mockados) da reformulação do app da GZH: uma
plataforma de utilidade diária, curadoria e comunidade, com um shell
totalmente separado para o **GZH Kids**.

Esta v1 não tem backend, autenticação, IA generativa real ou streaming de
áudio/vídeo — tudo é simulado com estado local/React, para servir de base
sólida e tipada para evoluir depois.

## Stack

- **React 19 + TypeScript + Vite**
- **React Router** para navegação entre telas
- **Zustand** para o estado global leve (perfil ativo, player de rádio, calculadora do Clube)
- **Tailwind CSS v4** com design tokens em `src/index.css` (`@theme`)
- Dados mockados e tipados em `src/data/*.ts`, no formato que uma API real devolveria

## Rodando localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção (tsc -b && vite build)
npm run lint      # oxlint
```

## Estrutura

```
src/
  data/        tipos + mocks (home, notícias, destemperados, clube, vídeos, clictempo, games, kids)
  store/       estado global (zustand): perfil ativo, rádio, calculadora do Clube
  components/  UI compartilhada do perfil principal (nav, top bar, mini-player, modal de perfil, etc.)
  components/kids/  shell e navegação do GZH Kids
  screens/main/      Home, Notícias, Destemperados, Vídeos, Clube, ClicTempo, IA, Games
  screens/kids/      Início, Jogos, Pais
  utils/placeholder.ts  única função que gera URLs de imagem de placeholder (troque aqui por um serviço real)
```

## Perfis

O perfil principal e o **GZH Kids** são shells independentes (paleta,
tipografia, navegação inferior e status bar próprias) — a troca acontece
pelo seletor de perfil (avatar no topo da Home) e redireciona entre as
rotas `/` e `/kids`.
