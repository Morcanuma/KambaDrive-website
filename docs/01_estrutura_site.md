# 01 — Estrutura do Site

> Redesign v2 — clone da estrutura de https://driveempower.com/

## Paginas (8)

| Pagina | Ficheiro | Descricao |
|--------|----------|-----------|
| Home | `index.html` | Hero 2-col + Stats + Motoristas + Passageiros + Testemunhos + Promos + Noticias 4-col + Download/QR + Expansao + Pre-Registo |
| Motoristas | `pages/motoristas.html` | Hero + Ganhe Mais + Precos + Diferencial 3 blocos + CTA + Ref. Motoristas + Ref. Passageiros + 6 Testemunhos + Noticias 4-col + FAQ link + Expansao |
| Passageiros | `pages/passageiros.html` | Hero + 3 Diferenciais + Promo + Ref. Amigos + 6 Testemunhos + Noticias 4-col + Passageiro Destaque + FAQ link + Expansao |
| Sobre | `pages/sobre.html` | Missao (texto centrado) + Tabs (Equipa 6 / Conselheiros 4) + QR Codes |
| Noticias | `pages/noticias.html` | Grid noticias (6 artigos, 1 featured) + Newsletter CTA |
| FAQ | `pages/faq.html` | 6 categorias com accordion + nav por categorias |
| Contacto | `pages/contacto.html` | Info + Formulario WhatsApp + FAQ rapido |
| Calculadora | `pages/calculadora.html` | Selector zona + slider ganhos + tabela comparativa interactiva |

## Componentes partilhados

- **Header**: Logo KD + nav (7 links) + CTA pre-registo pill. Fixo no topo, blur backdrop, sombra on scroll.
- **Footer**: Logo + 3 colunas links + legal + social (f/in/wa). Fundo graphite.
- **Section patterns**: section-surface (cinza), download-section (gradiente escuro), expansion-section (cinza), cta-section (gradiente escuro).

## Navegacao

```
[Logo KD] [Inicio] [Motoristas] [Passageiros] [Sobre] [Noticias] [FAQ] [Contacto] [Pre-Registo btn]
```

Mobile: hamburger menu (3 barras), overlay fullscreen, fecha ao clicar link.

## Seccoes da Home (ordem — clone DriveEmpower)

1. Hero — 2 colunas: texto esquerda (titulo dourado + 3 paragrafos + 2 botoes pill) + phones com moldura decorativa direita
2. Estatisticas — 3 cards grandes (1.000+ Corridas, 500+ Passageiros, 100+ Motoristas)
3. Melhor para Motoristas — texto + feature list + phone mockup imagem
4. Melhor para Passageiros — invertido: texto + phone mockup imagem
5. Testemunhos — "O que dizem os nossos utilizadores" + 3 cards
6. Promocoes — "Ganhe Mais! Poupe Mais!" + 2 botoes (Promos Motorista / Promos Passageiro)
7. Noticias — 4 cards em grid + botao "Ver todas as noticias"
8. Download — secao escura: imagem SVG + 2 botoes pill
9. QR Codes — 2 cards (Futuro Motorista / Futuro Passageiro) com QR
10. Expansao — "Traga o KambaDrive para a sua cidade" + botao contacto
11. Pre-Registo CTA — secao escura: formulario com input telefone → WhatsApp

## Inspiracao

Estrutura e ordem de seccoes baseadas em DriveEmpower, adaptadas para:
- Cores: Graphite + Gold (em vez de azul/roxo)
- Moeda: Kwanzas (Kz)
- Mercado: Luanda, Angola
- Modelo: assinatura fixa 10.000 Kz/semana ou 30.000 Kz/mes
- Pagamento: Multicaixa Express
- Imagens: placeholders temporarios (a substituir por fotos de Luanda e screenshots da app)
