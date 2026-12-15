# Notícias XSports — HTML + Bootstrap 5

Gerado a partir do arquivo "Noticias Xsports" no Figma.

## Estrutura
- `noticias.html`: listagem (Bento editorial / Grade uniforme)
- `noticias/*.html`: as 7 matérias
- `assets/css/noticias.css`: só o que o Bootstrap não cobre (cores, tipografia, cards, matéria)
- `assets/js/noticias.js`: troca de layout da proposta + botões de compartilhar
- `assets/img/`: imagens exportadas do Figma (WebP, 850 px de largura)

## Antes de subir
1. **Barra "Proposta"**: depois de escolher o layout, apague o bloco `xs-proposta` do `noticias.html` e deixe no grid só `news-grid--bento` ou `news-grid--uniform`.
2. **Links**: menu, redes sociais, Contato, Trabalhe Conosco e "Veja mais notícias" estão com `#` (procure por `TODO`).
3. **Header/footer**: se o site já tem os seus, use os do site e mantenha só o `<main>`.
4. **Bootstrap/ícones/fontes** vêm por CDN no `<head>`. Se o site já carrega, remova as linhas repetidas.
5. **Imagens**: são renders do Figma em 1x. Troque pelas originais em alta resolução, mantendo os mesmos nomes.
6. **Logo**: `logo-xsports.png` é um render de 196x28. Troque pelo SVG oficial.
