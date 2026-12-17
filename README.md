# Rosa & Mar Moda Praia

[Abrir a prévia no GitHub Pages](https://rafaelalves021.github.io/Rosa-e-mar/)

Prévia comercial estática de uma loja de moda praia em Magalhães Bastos, Rio de Janeiro. A navegação termina no atendimento da loja pelo WhatsApp. A cliente pode consultar uma peça ou reunir seus favoritos em uma única mensagem.

## Abrir a prévia

Abra [index.html](index.html) em um navegador moderno. Se recebeu o ZIP, primeiro extraia todo o conteúdo. Mantenha `assets`, `css` e `js` ao lado do HTML. Não é preciso instalar dependências ou executar comandos.

Fontes, catálogo, fotos, ícones e bibliotecas estão no pacote. O mapa, o Instagram, o WhatsApp e as rotas precisam de internet. O telefone depende de um aplicativo compatível. A loja recebe uma mensagem apenas quando a pessoa confirma o envio no WhatsApp.

Para apresentar, comece por **Explorar coleção**, entre em **Maiôs**, abra **Maiô Nanda** e passe para a segunda foto. Salve o modelo, escolha outra peça, abra o coração do cabeçalho e mostre **Consultar minhas escolhas**. Antes de uma nova demonstração, remova os itens pelo próprio painel.

### Capturas incluídas no projeto

| Tela | Desktop | Celular |
| --- | --- | --- |
| Abertura | [1440 px](docs/inicio-desktop.png) | [390 px](docs/inicio-celular.png) |
| Vitrine | [Desktop](docs/vitrine-desktop.png) | [Celular](docs/vitrine-celular.png) |
| Visualização rápida | [Desktop](docs/peca-desktop.png) | [Celular](docs/peca-celular.png) |
| Página inteira | [Desktop](docs/pagina-desktop.jpg) | [Celular](docs/pagina-celular.jpg) |

## O que confirmar antes da versão definitiva

- **Marca.** O material recebido continha o briefing em texto. A assinatura em SVG foi criada para esta apresentação a partir da descrição da rosa magenta e das ondas azuis. Substitua pelo arquivo oficial e valide as cores com a loja.
- **Imagens.** Toda a fotografia é ilustrativa, inclusive as duas vistas de cada peça. As imagens da coleção, das categorias, da campanha e do mosaico precisam de aprovação ou substituição. Veja os [créditos das imagens](docs/creditos.md).
- **Peças.** Os sete nomes foram mantidos como recebidos. Confirme com a loja a grafia de “South cadacinho e calcinha grapeada”, o agrupamento do sutiã meia-taça com calcinha trançada em Biquínis e as descrições curtas preparadas para a prévia. Não há preços, estoque, grades ou cores comerciais cadastrados.
- **Dados.** Confira o telefone, o perfil, o endereço, o total de seguidores, a nota e as avaliações na data da publicação. Os indicadores são estáticos. A loja é consultada pelo WhatsApp sobre horários, cores, tamanhos e valores.
- **Domínio.** Se o endereço público mudar, atualize `og:image`, `og:url` e o endereço canônico no cabeçalho. Os caminhos dos recursos locais são relativos.
- Remova os avisos de prévia e atualize os textos alternativos apenas quando os materiais correspondentes tiverem sido validados.

## Atualizar o catálogo

Edite a lista em [js/products.js](js/products.js). Para adicionar uma peça, copie um objeto da lista, separe-o com uma vírgula e altere seus campos.

| Campo | Uso |
| --- | --- |
| `id` | Identificador exclusivo e permanente em minúsculas, sem espaços ou acentos. Mantê-lo preserva favoritos e links externos. |
| `name` | Nome usado no cartão, na janela, no compartilhamento e na mensagem. |
| `category` | Biquínis, Maiôs ou Conjuntos. Os filtros são gerados a partir dos valores distintos. |
| `description` | Texto curto com informações verificadas da peça. |
| `photos` | Lista com pelo menos um nome de arquivo de `assets/images/products/`. A primeira foto é a capa, a segunda aparece ao passar o mouse e todas entram na galeria. |

Use somente texto simples de origem confiável. Os itens são inseridos no HTML da vitrine. Para uma nova categoria, adicione também o destaque em `.category-grid` e o link correspondente no rodapé, com `data-category` idêntico ao valor em `products.js`.

Os favoritos ficam no `localStorage` do navegador, na chave `rosaemar.favoritos.v1`. Cada domínio tem sua própria lista. Em ambientes com armazenamento restrito, a seleção pode durar só até recarregar a página. A persistência de arquivos locais depende do navegador.

Ao abrir pelo disco, **Compartilhar** usa o link de consulta da peça pelo WhatsApp. Na hospedagem, gera um link direto, como `?peca=nanda#vitrine`. O navegador pode oferecer compartilhamento nativo, copiar o link ou exibir o campo para cópia manual.

## Substituir imagens e aplicar a marca

Use arquivos WebP otimizados com os mesmos nomes. Se trocar nomes, revise os caminhos no HTML, no CSS e no cadastro. Ajuste `width`, `height` e `alt` conforme os novos materiais.

| Pasta | Direção de recorte |
| --- | --- |
| `assets/logo/` | Substitua `rosa-e-mar.svg`. O desenho atual tem proporção 264 × 76. O rodapé aplica o logo em branco via CSS. |
| `assets/icons/` | Substitua `rosa.svg` pelo símbolo oficial quadrado. |
| `assets/images/banners/` | `verao.webp` tem 1923 × 818, com modelo à direita. `verao-mobile.webp` tem 900 × 751 e sujeito central. Em `mergulho.webp` o assunto fica à esquerda. |
| `assets/images/products/` | Fotos verticais na proporção 4:5. As atuais têm 556 × 695. Preserve o enquadramento ao exportar as duas vistas. |
| `assets/images/categories/` | Retratos verticais. A primeira categoria ganha recorte horizontal no celular. |
| `assets/images/about/` | Paisagem e detalhe de tecido. Substitua por registros da família, da loja ou do processo de confecção. |
| `assets/images/instagram/` | O mosaico usa quatro arquivos desta pasta e duas imagens de produtos. Altere os seis elementos de `.mosaic` no HTML para aplicar conteúdo aprovado. |

Os tokens de cor, espaçamento, fontes e sombra estão em `:root` no [CSS principal](css/style.css). Os ajustes por largura estão em [responsive.css](css/responsive.css). A redução de movimento é tratada em [animations.css](css/animations.css) e [animations.js](js/animations.js).

## Contato, mapa e avaliações

No [index.html](index.html), edite o JSON-LD com id `store-data`. O preenchimento da interface usa esse mesmo bloco.

- Escreva `telephone` com país, DDD e número de celular, no formato `+55 21 98091-4819`. O WhatsApp utiliza o mesmo número sem pontuação. O primeiro valor de `sameAs` é o Instagram.
- Use `address` para os campos postais. O bairro fica em `district` no início de [js/script.js](js/script.js). Revise também os textos editoriais e metadados em caso de mudança de bairro ou cidade. Mapa e rota usam o nome da loja e o número 1114 sem ponto de milhar para evitar interpretações incorretas.
- Altere `aggregateRating.ratingValue` com ponto decimal e `reviewCount` como inteiro. Mantenha os valores iniciais do HTML sincronizados nos campos `data-rating`, `data-count` e `data-total`. Confira também o número de seguidores na história e no Instagram.
- Em `#avaliacoes`, cada `figure.swiper-slide` contém a citação, as iniciais, o nome e a nota. Edite ou duplique o bloco apenas com depoimentos reais. Identifique os trechos abreviados.
- Os textos de consulta e os destinos externos ficam em [js/script.js](js/script.js). [js/favorites.js](js/favorites.js) administra a seleção salva.

## Publicação pelo GitHub Pages

1. Mantenha `index.html`, `.nojekyll`, `assets/`, `css/` e `js/` na raiz do repositório. Se partir de um ZIP, extraia os arquivos antes de enviar.
2. Salve os arquivos na branch escolhida, por exemplo `main`.
3. No repositório, abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch e selecione **/(root)**. Salve. Consulte o [guia de configuração do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Após a implantação, abra a URL exibida pelo GitHub. Verifique `?peca=nanda#vitrine`, o mapa, o compartilhamento e as mensagens em um celular. Quem tiver a URL pública poderá ver a prévia.

O código usa HTML5, CSS, JavaScript nativo e cópias locais de GSAP com ScrollTrigger 3.13.0, Swiper 11.2.10 e Lucide 0.468.0. As fontes são DM Sans e Cormorant Garamond. A assinatura provisória usa contornos de Dancing Script. Preserve os avisos de licença em `assets/fonts/` e `assets/vendor/`.

## Verificações da prévia

Testes no Chrome com abertura por arquivo e por HTTP em subdiretório. Larguras verificadas em pixels — 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 e 1920.

Foram verificados o carregamento das imagens, o menu, os filtros, a navegação, os gestos simulados, os diálogos, o retorno de foco, os favoritos após recarregar, os links de consulta, os textos decodificados do WhatsApp, o compartilhamento por URL e o marcador da loja. Também houve revisão com animações e com movimento reduzido. A inspeção automática de acessibilidade é complementar à revisão manual.

Os testes não enviaram mensagens nem efetuaram ligações. O compartilhamento por aplicativos nativos e a navegação em aparelhos físicos permanecem para homologação.
