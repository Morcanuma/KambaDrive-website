# 03 — Design System

> Actualizado apos redesign v2 (clone DriveEmpower)

## Cores

| Nome | Hex | Uso |
|------|-----|-----|
| Graphite | `#2C2C2C` | Cor primaria, textos, header, footer |
| Gold | `#D4AF37` | Accent, CTAs, icones, destaques, titulos hero |
| Gold Light | `#F1D592` | Gradientes, fundos suaves, avatars |
| Gold Dark | `#AA8E28` | Hover states, titulos accent |
| Black | `#000000` | Hover escuro |
| White | `#FFFFFF` | Background principal |
| Surface | `#F8F9FB` | Seccoes alternadas |
| Surface Variant | `#EAEBEF` | Bordas, separadores, slider tracks |
| Text Primary | `#1A1A1A` | Titulos |
| Text Secondary | `#707070` | Paragrafos |
| Text Tertiary | `#A0A0A0` | Hints, notas, subtextos |
| Success | `#00C853` | Badges positivos, poupanca na calculadora |
| Error | `#FF5252` | Alertas, valores negativos na calculadora |

## Tipografia

- **Fonte**: Inter (Google Fonts)
- **Fallback**: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif
- **Pesos**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)

### Escala

| Elemento | Tamanho | Peso |
|----------|---------|------|
| H1 | clamp(2rem, 5vw, 3.2rem) | 700 |
| H1 Hero Accent | clamp(2rem, 4.5vw, 3rem) | 700, cor gold-dark |
| H2 | clamp(1.6rem, 4vw, 2.4rem) | 700 |
| H3 | clamp(1.2rem, 3vw, 1.6rem) | 700 |
| Body | 1.05rem | 400 |
| Small | 0.85-0.9rem | 400-500 |
| Label | 0.8rem uppercase | 700 |
| Stats Number | clamp(2.2rem, 5vw, 3rem) | 800, cor gold |

## Espacamento

- **Border radius**: 12px (cards, botoes), 8px (inputs, icones), 9999px (pill buttons)
- **Seccao padding**: 80px vertical (60px mobile)
- **Container max-width**: 1140px
- **Grid gap**: 24-32px

## Botoes

| Variante | Background | Texto | Borda |
|----------|-----------|-------|-------|
| Primary | Graphite | White | Graphite |
| Gold | Gold | Graphite | Gold |
| Outline | Transparent | Graphite | Graphite |
| White | White | Graphite | White |
| Dark | Graphite | White | Graphite |
| Pill | qualquer + border-radius 9999px | — | — |

Tamanhos: btn-sm (10px 24px), default (14px 32px), btn-lg (16px 40px)

## Sombras

- **Default**: `0 2px 16px rgba(0,0,0,0.08)`
- **Large**: `0 8px 32px rgba(0,0,0,0.12)`

## Componentes

### Cards
- Background branco, border 1px surface-variant, radius 12px
- Hover: translateY(-4px) + sombra + border gold

### Section Labels
- Uppercase, letter-spacing 2px, cor gold, font-size 0.8rem

### Feature Lists
- Cada item com checkmark circle (gold background, icone escuro)

### Testimonials
- Grid 3 colunas, card com estrelas gold + blockquote italic + avatar iniciais + nome/role

### Featured Profile
- Flex row, avatar grande (100px) + blockquote + nome + detalhe

### Stats
- Grid 3 colunas, numero grande (gold), label bold, sub-texto

### Phone Mockups
- Imagem com max-width 300px, drop-shadow, centrado

### Hero Phones Frame
- Moldura decorativa: border 12px rgba(gold, 0.15), border-radius 24px, offset top-right

### Referral Steps (numerados)
- Numero em circulo gold (28px), texto ao lado, 4 passos

### Differentiator Blocks
- H3 em gold-dark + paragrafo, max-width 800px centrado

### Tabs
- Flex row, botoes com border-bottom 3px, active = gold

### Pricing Cards
- 2 cards lado a lado, popular com badge "Popular" e border gold

### Download Section
- Fundo gradiente escuro, imagem SVG centrada, botoes pill

### QR Section
- Cards centrados com imagem QR 180x180px

### Earnings Calculator
- Slider com thumb gold, tabela comparativa grid 3-col, summary text

## Responsivo

| Breakpoint | Layout |
|-----------|--------|
| > 1024px | Desktop: grids 2-4 colunas, hero 2-col |
| 768-1024px | Tablet: grids 1-2 colunas, hero empilhado |
| < 768px | Mobile: 1 coluna, menu hamburger, testimonials 1-col |
| < 480px | Small: botoes full-width, phones menor |
