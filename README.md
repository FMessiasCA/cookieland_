# Cookieland — loja estática

Website estático da Cookieland, desenvolvido em HTML5, CSS3 e JavaScript puro (ES Modules). Não usa framework, backend, banco de dados ou serviço de pagamento.

## Estrutura do projeto

```text
cookieland/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── cardapio.js       # ARQUIVO PRINCIPAL: categorias, produtos, textos, preços e imagens
│   ├── products.js      # Converte o cardápio para o formato usado pelo site e carrinho
│   ├── config.js        # WhatsApp, Instagram e nome da empresa
│   ├── cart.js          # Regras do carrinho e localStorage
│   └── main.js          # Interface, navegação e finalização pelo WhatsApp
├── assets/
│   ├── icons/
│   └── images/
│       ├── cookies/     # Fotos dos cookies
│       ├── bolos/       # Fotos futuras de bolos
│       ├── brigadeiros/ # Fotos futuras de brigadeiros
│       ├── kits/        # Fotos futuras de kits
│       ├── bebidas/     # Fotos futuras de bebidas
│       └── especiais/   # Fotos futuras de produtos sazonais
└── tests/
```

## Onde editar o cardápio

Abra **`js/cardapio.js`**. Esse é o único arquivo que você precisa editar para adicionar, alterar, ocultar ou organizar categorias e produtos.

Cada categoria tem:

- `id`: identificador único, sem espaços e sem acentos.
- `nome`: nome que aparece no site.
- `pastaImagens`: pasta onde ficam as fotografias daquela categoria.
- `visivel`: `true` para mostrar a categoria no cardápio; `false` para mantê-la em novidades.
- `produtos`: lista de produtos daquela categoria.

Cada produto tem:

- `id`: identificador único.
- `nome`: nome exibido.
- `descricao`: descrição apresentada no card.
- `ingredientes`: texto que aparece em “Ver ingredientes”.
- `preco`: preço escrito de forma natural, como texto: `"12,59"`.
- `imagem`: somente o nome do arquivo, como `"cookie-chocolate.webp"`.
- `textoImagem`: descrição acessível da fotografia.
- `disponivel`: `true` para vender; `false` para ocultar temporariamente.
- `destaque`: `true` para colocar o selo “Destaque”.

O site monta o endereço da fotografia juntando `pastaImagens` com `imagem`. Por exemplo, `pastaImagens: "assets/images/bolos/"` e `imagem: "bolo-chocolate.webp"` resultam em `assets/images/bolos/bolo-chocolate.webp`.

**Limitação importante de sites estáticos:** o navegador não consegue listar automaticamente os arquivos de uma pasta do servidor sem uma API/backend. Por isso, as fotos ficam organizadas em pastas por categoria, mas você informa o nome de cada arquivo no cadastro do produto. Não é necessário escrever o caminho completo.

## Exemplo: adicionar uma categoria nova

Dentro de `CARDAPIO.categorias`, acrescente um objeto como este:

```js
{
  id: "bolos",
  nome: "Bolos",
  descricao: "Bolos para compartilhar.",
  pastaImagens: "assets/images/bolos/",
  visivel: true,
  status: "Em breve",
  produtos: [
    {
      id: "bolo-chocolate",
      nome: "Bolo de Chocolate",
      descricao: "Descrição de apresentação do bolo.",
      ingredientes: "Lista de ingredientes a confirmar.",
      preco: "35,00",
      imagem: "bolo-chocolate.webp",
      textoImagem: "Fatia de bolo de chocolate.",
      disponivel: true,
      destaque: false
    }
  ]
}
```

Crie a pasta `assets/images/bolos/`, coloque a foto nela e cadastre o nome do arquivo em `imagem`. Ao definir `visivel: true`, a categoria e seus produtos aparecem automaticamente no cardápio. Ela deixa de aparecer na lista de novidades.

Para uma categoria nova, repita o mesmo modelo e escolha outro `id`, `nome` e `pastaImagens`, por exemplo `bebidas` e `assets/images/bebidas/`.

## Modo de demonstração

O catálogo atual está propositalmente com:

```js
modoDemonstracao: true
```

Isso mostra um aviso no site dizendo que preços, descrições e ingredientes são exemplos fictícios. **Não divulgue nem aceite pedidos com esses dados como se fossem a receita comercial real.** Quando todas as informações estiverem confirmadas, altere para `false`.

Os preços de exemplo estão em formatos como `"9,90"`, `"12,50"` e `"10,50"`. O site converte esses valores para números internamente para calcular o carrinho.

## Configurações comerciais

Em `js/config.js` ficam o WhatsApp e o Instagram. O WhatsApp deve conter DDI + DDD + número, somente algarismos. O número salvo é o que foi informado para este teste; confirme que é o contato comercial correto antes de publicar.

## Como executar localmente

Como o projeto usa módulos JavaScript, abra por um servidor estático em vez de abrir o `index.html` diretamente com `file://`.

Com Python instalado, entre na pasta e execute:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Testes

Com Node.js instalado, na pasta raiz execute:

```bash
npm test
```

Os testes cobrem a conversão dos preços, catálogo por categorias, imagens locais, inclusão, quantidade, remoção, totais e persistência do carrinho.

## Observações

- Não há pagamento online, cálculo de frete ou confirmação automática de estoque.
- O pedido é encaminhado ao WhatsApp para confirmação manual.
- O carrinho usa `localStorage`.
- Para colocar o site no ar, publique a pasta em uma hospedagem estática como Render Static Site, Netlify ou GitHub Pages.
