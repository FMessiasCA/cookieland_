# Cookieland — loja estática

Primeira versão do website da Cookieland, feita em HTML5, CSS3 e JavaScript puro (ES Modules). Não utiliza framework, backend, banco de dados ou serviço de pagamento.

## Estrutura

```text
cookieland/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   ├── products.js
│   ├── cart.js
│   └── main.js
└── assets/
    ├── icons/
    │   └── favicon.svg
    └── images/
        ├── cookieland-hero.webp
        ├── cookie-red-velvet.webp
        ├── cookie-cupuacu.webp
        ├── cookie-nutella.webp
        └── cookie-oreo.webp
```

## Antes de publicar

Há duas configurações comerciais que precisam ser preenchidas:

1. **Telefone do WhatsApp:** abra `js/config.js` e informe `whatsappNumber` com DDI + DDD + telefone, somente algarismos. Exemplo de formato: `55` + DDD + número. Não use o número ilustrativo de ninguém; insira o contato oficial da empresa.
2. **Preços:** abra `js/products.js` e substitua `price: null` por um valor numérico em reais para cada produto, por exemplo `price: 12.5` (sem `R$`). Enquanto o preço estiver `null`, o card será exibido, mas o botão de adicionar ficará desativado para evitar pedidos com total incorreto.

As descrições são intencionalmente genéricas e não afirmam ingredientes, tamanho, peso ou recheio. O texto do Cookie de Cupuaçu informa que a combinação e o recheio continuam em definição.

## Imagens

As imagens que acompanham esta versão são **ilustrativas** e foram geradas para compor o protótipo visual. Elas não representam necessariamente a receita, o recheio, o tamanho ou a aparência dos produtos vendidos pela Cookieland. Substitua-as por fotos reais antes de divulgar a loja. Os caminhos ficam no catálogo (`js/products.js`) e podem ser alterados sem mexer no layout.

## Como executar localmente

Como o projeto utiliza módulos JavaScript, abra-o por um servidor estático local em vez de abrir o `index.html` diretamente via `file://`.

Com Python instalado, entre na pasta do projeto e execute:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

Também é possível publicar a pasta em um serviço de hospedagem estática (por exemplo, GitHub Pages, Netlify ou Render Static Site). Não há comando de build.

## Como cadastrar ou ocultar produtos

No arquivo `js/products.js`, cada produto possui:

- `id`: identificador único, sem espaços.
- `name`: nome exibido.
- `category`: categoria.
- `description`: descrição breve.
- `price`: preço em reais ou `null` enquanto não definido.
- `image`: caminho da imagem local.
- `imageAlt`: texto alternativo da imagem.
- `active`: `true` para exibir ou `false` para ocultar.
- `featured`: marca o primeiro produto como destaque visual.

Para adicionar outro produto, copie um objeto do array `PRODUCTS`, altere o `id` e as informações e adicione a imagem em `assets/images/`.

## Carrinho e WhatsApp

- O carrinho fica em `localStorage` na chave `cookieland-cart-v1`.
- Quantidades podem ser aumentadas, reduzidas ou removidas.
- O total é calculado com base nos preços do catálogo.
- O pedido vazio não pode ser finalizado.
- A mensagem é montada no momento da confirmação e codificada com `encodeURIComponent()` no endereço `https://wa.me/`.
- O botão do WhatsApp só é habilitado quando há itens no carrinho e o telefone está configurado em formato válido.

## Teste do carrinho

Com Node.js instalado, execute na raiz do projeto:

```bash
node tests/cart.test.mjs
```

O teste valida inclusão, quantidades, remoção, totais, bloqueio de produto sem preço e recuperação do carrinho salvo.

## Observações

- A primeira versão não processa pagamento, calcula frete nem confirma estoque.
- A conversa no WhatsApp é o canal final para combinar disponibilidade, entrega/retirada e demais detalhes.
- O projeto foi preparado para catálogo e categorias extensíveis, mas não possui painel administrativo: atualizações são feitas nos arquivos JavaScript nesta etapa.
