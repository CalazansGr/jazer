# Jazer — site

Site da Jazer (conserto, manutenção, higienização e venda de cadeiras de escritório).
Site estático em HTML/CSS/JS: abra `index.html` ou rode `python -m http.server` na pasta.

## Paleta
- Azul-marinho `#0b2a4a` (predominante) e amarelo `#ffb200` (destaque).
- Tema da home em `assets/jazer-theme.css`; páginas internas em `higienizacao/style.css`, `loja/style.css` e `sobre/sobre.css`.

## Trocar antes de publicar (hoje são dados de exemplo)
- **Telefones / WhatsApp**: `(00) 0 0000-0000` e `5500000000000` (busque no projeto). O formulário da home usa `JAZER_WHATSAPP` no final de `index.html`.
- **E-mail, CNPJ e endereço**: `atendimento@jazer.com.br`, `00.000.000/0001-00`, "Endereço da empresa…" (rodapé da home, `sobre/`).
- **Domínio**: URLs `https://jazer.com.br/` (canonical, Open Graph, JSON-LD). Crie um `sitemap.xml` e `CNAME` quando tiver o domínio.
- **Textos de empresa herdados**: números (clientes/consertos/"Desde 2015"), história em `sobre/`, preços do comparativo em `higienizacao/` e o catálogo/preços de `loja/`. Revise e atualize com os dados da Jazer.
- **Fotos**: as imagens em `assets/` (hero, antes/depois, produtos) vieram do projeto original; troque pelas da Jazer quando tiver.

## Rastreamento
Removidos pixel do Meta, Google Ads e GTM. Adicione os IDs da Jazer se for usar.
