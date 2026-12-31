# Páginas de produto — como atualizar

Cada produto ativo do painel tem uma página própria, por exemplo
`https://studiomimimos.com.br/produto/caixa-milk/`. As variações (Simples, 3D, Luxo) ficam juntas na mesma página.

## Quando atualizar

As páginas **não se atualizam sozinhas**. Depois de criar, editar, ocultar ou trocar a foto de um produto no painel, peça ao Claude: **"atualiza as páginas dos produtos"**.

Se esquecer, nada quebra: o produto continua aparecendo na página inicial. Só a página própria dele fica desatualizada (ou ainda não existe) até a próxima atualização.

## Produtos de Natal

Tudo que está na categoria "Natal" aparece no site só de **1º de outubro a 25 de dezembro**, sem precisar mexer no painel. As páginas próprias desses produtos só voltam quando o programa roda de novo: em outubro, peça **"atualiza as páginas dos produtos"**.

## O que o programa faz

Comando, rodado na pasta do site: `node scripts/gerar-paginas.mjs`

1. Lê os produtos ativos do painel (só leitura, com a chave pública).
2. Cria ou atualiza `produto/<endereço>/index.html` e a foto do link no WhatsApp (`link-….jpg`, precisa do ffmpeg). Nas fotos com o fundo padrão, a peça é aproximada e o fundo é estendido dos lados; nas outras, a foto inteira fica sobre ela mesma desfocada. O nome muda junto com a foto, para o WhatsApp não ficar com a antiga.
   Também cria uma versão menor de cada foto em `assets/img/cards/`, usada nos cards da home e no "Veja também". Foto nova sem versão menor aparece normal, com a original do painel.
3. Apaga as páginas de produtos que saíram do site.
4. Atualiza o `sitemap.xml`, o `produto/paginas.json` (usado pela home para os links "Ver detalhes") e o bloco de perguntas frequentes (FAQPage) no `index.html`.

Depois é só conferir na prévia e publicar.

## Cuidados

- **Endereço = nome do produto.** "Caixa Milk Luxo", "Caixa Milk 3D" e "Caixa Milk Simples" (mesmo grupo) viram `/produto/caixa-milk/`. Renomear um produto publicado muda o endereço, e o link antigo passa a cair na página "Ops! Esse mimo se perdeu no caminho". Renomeie só quando precisar.
- **Preço nos dados para o Google:** só entra quando o produto tem preço no painel. "Sob consulta" fica sem preço. Nada é inventado.
- **Não edite os arquivos de `produto/` à mão.** Eles são refeitos toda vez que o programa roda.

## Como testar os dados estruturados

- Teste de pesquisa aprimorada do Google: https://search.google.com/test/rich-results (cole o endereço de uma página de produto, depois de publicada)
- Validador do schema.org: https://validator.schema.org (aceita endereço ou o código da página)
