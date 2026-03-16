# 01 — Estrutura do Site

## Paginas

| Pagina | Ficheiro | Descricao |
|--------|----------|-----------|
| Home | `index.html` | Hero + Missao + Motoristas + Passageiros + Como Funciona + Pre-Registo |
| Motoristas | `pages/motoristas.html` | Beneficios + Como comecar + Precos + Comparacao + FAQ |
| Passageiros | `pages/passageiros.html` | Beneficios + Como funciona + Seguranca + FAQ |
| Sobre | `pages/sobre.html` | Visao + Valores + Porque Angola + Roadmap |
| Contacto | `pages/contacto.html` | Info + Formulario WhatsApp + FAQ rapido |

## Componentes partilhados

- **Header**: Logo + nav + CTA pre-registo. Fixo no topo, blur backdrop.
- **Footer**: Logo + links + legal + social. Fundo graphite.
- **Section patterns**: section-surface (cinza claro), section-dark (graphite), cta-section (gradiente escuro).

## Navegacao

```
[Logo] [Inicio] [Motoristas] [Passageiros] [Sobre] [Contacto] [Pre-Registo btn]
```

Mobile: hamburger menu, overlay fullscreen.

## Seccoes da Home (ordem)

1. Hero — titulo + subtitulo + 2 botoes + mockup telefone
2. Missao — 3 cards (Justica, Confianca, Feito para Angola)
3. Para Motoristas — texto + feature list + demo cards
4. Para Passageiros — texto + feature list + demo cards (reverse)
5. Como Funciona — 4 passos
6. Pre-Registo CTA — formulario com input telefone
