# 03 — Design System

## Cores

| Nome | Hex | Uso |
|------|-----|-----|
| Graphite | `#2C2C2C` | Cor primaria, textos, header, footer |
| Gold | `#D4AF37` | Accent, CTAs, icones, destaques |
| Gold Light | `#F1D592` | Gradientes, fundos suaves |
| Gold Dark | `#AA8E28` | Hover states |
| Black | `#000000` | Hover escuro |
| White | `#FFFFFF` | Background principal |
| Surface | `#F8F9FB` | Seccoes alternadas |
| Surface Variant | `#EAEBEF` | Bordas, separadores |
| Text Primary | `#1A1A1A` | Titulos |
| Text Secondary | `#707070` | Paragrafos |
| Text Tertiary | `#A0A0A0` | Hints, notas |
| Success | `#00C853` | Badges positivos |
| Error | `#FF5252` | Alertas, SOS |

## Tipografia

- **Fonte**: Inter (Google Fonts)
- **Fallback**: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif
- **Pesos**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)

### Escala

| Elemento | Tamanho | Peso |
|----------|---------|------|
| H1 | clamp(2rem, 5vw, 3.2rem) | 700 |
| H2 | clamp(1.6rem, 4vw, 2.4rem) | 700 |
| H3 | clamp(1.2rem, 3vw, 1.6rem) | 700 |
| Body | 1.05rem | 400 |
| Small | 0.85-0.9rem | 400-500 |
| Label | 0.8rem uppercase | 700 |

## Espacamento

- **Border radius**: 12px (cards, botoes), 8px (inputs, icones)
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

### Steps
- Numero em circulo (graphite bg, gold text), titulo + descricao

## Responsivo

| Breakpoint | Layout |
|-----------|--------|
| > 1024px | Desktop: grids 2-4 colunas |
| 768-1024px | Tablet: grids 1-2 colunas |
| < 768px | Mobile: 1 coluna, menu hamburger |
| < 480px | Small: botoes full-width, phone menor |
