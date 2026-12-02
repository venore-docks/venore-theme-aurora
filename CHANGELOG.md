# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). A versão segue
`package.json#version` (e `manifest.ts`, que precisa ter o mesmo número).

## [0.2.8] - 2026-12-02

### Changed

- Modo claro: o fundo da página e o `muted`/`secondary` deixam de ser tingidos pela marca e passam a ser cinza neutro derivado do `--foreground` (`color-mix` com `--card`): o azul no fundo pesava e o cartão ainda grudava na página. Cartão sobre o fundo 1,10:1 → 1,25:1; borda dos cartões mais escura (1,57:1 → 1,84:1 sobre o cartão). A cor da marca fica em botões, selos, menu lateral e no hover das linhas (`--accent`).

## [0.2.7] - 2026-12-02

### Fixed

- Destaque de item de select e de menu (`focus:bg-accent focus:text-accent-foreground` do core) ilegível: na paleta gerada por cor de marca o `--accent` é o complementar (salmão no portal da FEM) e, no escuro, o texto vinha quase preto (`#131111` sobre `#b87468`) enquanto o resto da lista é claro; no claro o salmão lia como alerta. `--accent` agora é um tom da marca sobre o cartão, com `--accent-foreground` = `--foreground`, nos dois modos (texto 14:1 no claro, 12:1 no escuro). Verificado ao vivo no portal: hover do select do Radix legível nos dois modos.

### Changed

- Modo claro com hierarquia: degraus visíveis entre fundo, cartão e `muted`/`secondary` (cartão sobre o fundo 1,04:1 → 1,10:1; `muted` sobre o cartão 1,12:1 → 1,21:1, o hover `bg-muted` volta a aparecer). `--input` passa a ser mais escuro que `--border` (borda de campo sobre o cartão 1,42:1 → 3,5:1, WCAG 1.4.11); `--muted-foreground` derivado do `--foreground` (6:1 sobre o `muted`).
- Os valores são derivados de `--card`, `--primary` e `--foreground` da paleta ativa (`color-mix(in oklch, …)`), então valem para qualquer paleta. As regras usam `html[data-theme="aurora"][data-theme]:root` (0,3,1): a paleta do core é emitida em `html[data-theme]` (0,1,1) e, no escuro, `.dark` (0,2,1), e ganhava do bloco base.
- Rail (modo claro) declara o próprio `--region-rail-accent`: tom claro da marca com texto escuro, que passa o critério accent/fundo ≥ 3:1 sobre a rail escura. No escuro segue o padrão do core (accent da página). `theme:check --no-browser` passa; o CSS fecha em 6105/6144 bytes gzip.

## [0.2.6] - 2026-11-30

### Fixed

- Footer da 0.2.5 saía sem layout no site: o `@source` que o core gera por tema parte do diretório do export `./manifest` (aqui `legacy/`, compat 7.x), então o Tailwind nunca escaneava `components/` e as classes novas do footer (grid de 4 colunas, `sm:min-h-8`, `sm:gap-x-6`, `mt-9`…) não eram geradas. `theme.css` agora declara `@source "./components"`. Verificado compilando com o pipeline Tailwind do core: sem a linha, 0 de 6 classes novas saem no CSS; com ela, 6 de 6.

## [0.2.5] - 2026-11-30

### Changed

- Footer deixa de parecer parte da página: superfície própria (tokens `--region-footer-*` no `theme.css`, sempre escura e tingida pela marca; no modo escuro um degrau abaixo do fundo) e linha de topo em gradiente da marca.
- Footer: cartões de tarefas e chips viram colunas de links (sem cartão, ícone de item ou descrição), com `<nav aria-label>` por grupo. Grupos sem descrição (Rede FEM) viram uma linha de links.
- Footer: cadeado só em página com login, em tamanho menor, com legenda "Requer login" na barra inferior (só aparece se houver página restrita); ícone de saída só em link externo. Alvo de toque de 44px no mobile e 32px a partir de `sm`.

## [0.2.4] - 2026-11-18

### Changed

- Contraste do modo claro: `--background` 0.965 (e `--app-bg-*` 0.972→0.958), `--muted` 0.94, `--muted-foreground` 0.45, `--border`/`--input` 0.86. Cartão sobre o fundo passa de 1,04:1 a 1,11:1, borda sobre o cartão de 1,35:1 a 1,53:1.
- `--warning` (claro) 0.52 0.15 65: `text-warning` passa de 3,75:1 (abaixo do AA) a 5,7:1 sobre o cartão.
- Modo escuro: `--destructive` 0.64 com `--destructive-foreground` escuro. `text-destructive` passa de 4,07:1 a 4,8:1 e o texto do botão vermelho de 3,98:1 a 5,3:1.

## [0.2.3] - 2026-11-12

### Changed

- Coluna de conteúdo mais larga: `--page-width-contained: 90rem` e `--page-width-wide: 100rem` no `theme.css` (o kit usava 6xl; em monitor 1920 sobravam ~270px de margem de cada lado). O footer usa o mesmo token. Exige core >= 0.7.8.

## [0.2.2] - 2026-11-12

### Changed

- Footer: `max-w-6xl` (alinhado ao conteúdo e aos breadcrumbs, antes `7xl`) e padding vertical da faixa do sitemap reduzido (`py-8 lg:py-10`, antes `py-10 lg:py-14`).

## [0.2.1] - 2026-11-11

### Added

- Região `footer` própria: "Mapa do site" em grupos. Grupos do menu `sitemap` com descrição viram cartões de tarefas (ícone, rótulo, descrição de uma linha, selos de link externo e de página com login); grupos sem descrição (ex.: Rede FEM) viram chips. Sem grupos, ou na área admin, cai no rodapé do kit.
- `sitemap-meta.ts`: ícone/descrição/restrição por rótulo normalizado (pt-BR, Portal do Colaborador). Item sem entrada renderiza só o rótulo.
- `messages.ts`: textos `aurora.sitemap.*`.

## [0.2.0] - 2026-10-05

### Changed

- Migrado para o contrato de tema 8.0.0 do Venore Docks (`theme.ts` com `defineTheme`, exportado em
  `./theme`; `venoreTheme` no `package.json`). Layout `rail` do kit, colapso no header e menu do
  header a partir de `lg` declarados no manifesto.
- Componentes próprios substituídos pelo kit do core: nenhuma região forkada. A identidade (rail
  escura tingida pela paleta nos dois modos, borda sutil a 18% no claro, larguras 15rem/4.25rem,
  scrim escuro, tipografia) vive só em tokens: `[data-aurora-rail]` virou `--region-rail-*`.
- JS client do tema: 4,7 KB gz (9 módulos) → 0.

### Added

- Opções: `rail-tone` (sempre escura / segue o modo) e `density` (confortável / compacta).
- Estilo de seção `midnight` e variante `glow` do bloco card (só CSS); escolhas de fonte.
- Regra de paleta `regions.rail.tone = "dark"` (paleta gerada por cor de marca mantém a rail escura).

### Compatibility

- Cores 7.x continuam funcionando nesta versão: `index.ts` exporta o `Shell` da 0.1.13 (congelado
  em `legacy/`) e `./manifest` aponta para um manifesto com contrato 7.0.0. Sai na 0.3.0.

## [0.1.13] - 2026-10-01

### Changed

- Rail fixo na altura da tela no desktop: o menu não some ao rolar a página.
- Menu do cabeçalho só aparece no header a partir do desktop; no mobile vai pro fim do drawer.
- Fundo atrás do drawer mobile escurece a página (token `--aurora-scrim`) em vez do véu claro.
- Ícones centralizados no rail recolhido; títulos de grupo do admin sem transparência
  (contraste ≥ 4.5:1).

## [0.1.12] - 2026-10-01

### Fixed

- Borda do rail no modo claro quase branca: agora usa a cor da borda da página com opacidade baixa
  (18%). Inclui o segmento ativo do seletor Site/Admin.
- Rail não seguia o matiz das paletas distantes do violeta (Floresta saía azul, Rubro saía
  magenta): as misturas de cor usam base com matiz `none`.
- Texto secundário do rail no modo escuro abaixo de 4.5:1 de contraste depois do tingimento.
- Marca do header encostando no botão de recolher a sidebar (folga à esquerda no desktop).

### Added

- README e este CHANGELOG.

## [0.1.11] - 2026-10-01

### Added

- Rail tingido pela cor primária da paleta ativa, sempre escuro.
- Paletas escritas à mão com mais personalidade (Espaço, Ametista, Âmbar, Rubro, Floresta,
  Grafite, Oceano).

### Changed

- Botão de recolher a sidebar mora dentro do header (fica sempre por cima e acompanha o header
  fixo).

## [0.1.10] - 2026-10-01

### Fixed

- Sidebar ilegível no modo claro (texto do modo claro sobre o rail escuro).
- `manifest.version` defasado em relação à tag.
- JSON-LD do breadcrumb serializado com `serializeJsonLd`.

### Added

- `capabilities.headerBehavior` (libera o formulário de header fixo/encolher em `/admin/themes`).

## [0.1.9] - 2026-09-30

- Respeita `nav.hideLoginLink` e o link de login no rodapé.

## [0.1.8] - 2026-09-24

- Paletas renomeadas: FEM → Oceano, Oceano → Espaço (ids mantidos).

## [0.1.7] - 2026-09-24

- Botão de recolher a sidebar com borda de destaque sobre o header no modo escuro.

## [0.1.6] - 2026-09-23

- `manifest.version` sincronizado com o `package.json`.

## [0.1.5] - 2026-09-23

- Botão de recolher a sidebar não fica mais atrás do header.

## [0.1.4] - 2026-09-22

- Link externo do main-nav abre em nova aba.

## [0.1.3] - 2026-09-20

- Paleta FEM (Portal do Colaborador), escrita à mão.

## [0.1.2] - 2026-09-19

- Sidebar do site com a mesma cor da sidebar do admin.

## [0.1.1] - 2026-09-19

- Ícones não são mais cortados no rail recolhido.

## [0.1.0] - 2026-09-19

- Primeira versão: arranjo rail (sidebar de altura inteira, header só sobre o conteúdo).
