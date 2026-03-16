# KambaDrive — Website Institucional

Site institucional do KambaDrive. HTML/CSS/JS puro, sem dependencias.

## Correr localmente

Qualquer servidor local serve. Exemplos:

```bash
# Python
cd website/src && python -m http.server 8080

# Node (npx)
cd website/src && npx serve .

# VS Code
# Instala extensao "Live Server" e abre src/index.html
```

Depois abre `http://localhost:8080` no browser.

## Estrutura

```
website/
├── README.md
├── docs/
│   ├── 01_estrutura_site.md
│   ├── 02_conteudo_paginas.md
│   ├── 03_design_system.md
│   └── 04_roadmap_site.md
├── src/
│   ├── index.html              # Home
│   ├── css/style.css           # Todos os estilos
│   ├── js/main.js              # Interacoes
│   └── pages/
│       ├── motoristas.html
│       ├── passageiros.html
│       ├── sobre.html
│       └── contacto.html
└── public/                     # Assets (logo, favicon, imagens)
```

## Deploy

Hospedar em GitHub Pages, Netlify ou Vercel — basta apontar para a pasta `src/`.

## Notas

- Cores da marca: Graphite (#2C2C2C), Gold (#D4AF37), White
- Fonte: Inter (Google Fonts)
- Mobile-first, totalmente responsivo
- Formularios redireccionam para WhatsApp (sem backend)
