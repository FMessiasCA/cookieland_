/**
 * CARDÁPIO DA COOKIELAND — ARQUIVO PRINCIPAL DE EDIÇÃO
 *
 * Aqui você cadastra categorias e produtos sem precisar alterar o layout do site.
 *
 * COMO ADICIONAR UM PRODUTO:
 * 1. Copie um dos objetos dentro de "produtos".
 * 2. Dê a ele um id único, um nome, descrição, preço e nome da imagem.
 * 3. Salve a foto na pasta indicada em "pastaImagens" da categoria.
 * 4. Deixe disponivel: true para exibir e false para ocultar.
 *
 * PREÇO: escreva como no dia a dia, usando vírgula: "12,59".
 * IMAGEM: informe somente o nome do arquivo, por exemplo "meu-cookie.webp".
 *
 * IMPORTANTE: este arquivo está em MODO DE DEMONSTRAÇÃO.
 * Descrições, ingredientes e preços abaixo são exemplos fictícios para teste.
 * Revise as receitas e os ingredientes antes de apresentar o site aos clientes.
 */
export const CARDAPIO = {
  modoDemonstracao: true,
  avisoDemonstracao:
    "Modo de demonstração: preços, descrições e ingredientes são exemplos fictícios para teste e ainda não representam o cardápio comercial da Cookieland.",

  categorias: [
    {
      id: "cookies",
      nome: "Cookies",
      descricao: "Cookies artesanais em sabores especiais.",
      pastaImagens: "assets/images/cookies/",
      visivel: true,
      status: "Em breve",
      produtos: [
        {
          id: "red-velvet",
          nome: "Cookie de Red Velvet",
          descricao:
            "Massa macia com toque de cacau e baunilha, cor vermelha marcante e pedaços de chocolate branco. Um encontro delicado entre sabor intenso e cremosidade.",
          ingredientes:
            "Farinha de trigo, manteiga, açúcar, ovo, cacau em pó, baunilha, chocolate branco e corante alimentício vermelho.",
          preco: "9,90",
          imagem: "cookie-red-velvet.webp",
          textoImagem: "Imagem ilustrativa de um cookie Red Velvet com chocolate branco.",
          disponivel: true,
          destaque: true
        },
        {
          id: "cupuacu",
          nome: "Cookie de Cupuaçu",
          descricao:
            "Massa amanteigada com um recheio cremoso inspirado no cupuaçu, combinando doçura e um toque frutado levemente ácido.",
          ingredientes:
            "Farinha de trigo, manteiga, açúcar, ovo, baunilha e creme de cupuaçu.",
          preco: "12,50",
          imagem: "cookie-cupuacu.webp",
          textoImagem: "Imagem ilustrativa de um cookie artesanal de cupuaçu.",
          disponivel: true,
          destaque: false
        },
        {
          id: "nutella",
          nome: "Cookie de Nutella",
          descricao:
            "Cookie de massa amanteigada com gotas de chocolate e um centro generoso de creme de avelã com cacau. Uma opção intensa para quem ama chocolate.",
          ingredientes:
            "Farinha de trigo, manteiga, açúcar, ovo, gotas de chocolate, creme de avelã com cacau e uma pitada de sal.",
          preco: "11,90",
          imagem: "cookie-nutella.webp",
          textoImagem: "Imagem ilustrativa de um cookie recheado com creme de avelã e cacau.",
          disponivel: true,
          destaque: false
        },
        {
          id: "oreo",
          nome: "Cookie de Oreo",
          descricao:
            "Massa macia com pedaços crocantes de biscoito tipo Oreo e gotas de chocolate branco, unindo textura e sabor em cada mordida.",
          ingredientes:
            "Farinha de trigo, manteiga, açúcar, ovo, cacau em pó, biscoito Oreo e chocolate branco.",
          preco: "10,50",
          imagem: "cookie-oreo.webp",
          textoImagem: "Imagem ilustrativa de um cookie com pedaços de biscoito Oreo.",
          disponivel: true,
          destaque: false
        }
      ]
    },

    // Para ativar uma categoria futura, altere visivel para true e cadastre produtos.
    {
      id: "bolos",
      nome: "Bolos",
      descricao: "Bolos para compartilhar e celebrar.",
      pastaImagens: "assets/images/bolos/",
      visivel: false,
      status: "Em breve",
      produtos: []
    },
    {
      id: "brigadeiros",
      nome: "Brigadeiros",
      descricao: "Docinhos para adoçar qualquer ocasião.",
      pastaImagens: "assets/images/brigadeiros/",
      visivel: false,
      status: "Em breve",
      produtos: []
    },
    {
      id: "kits-festa",
      nome: "Kits de festa",
      descricao: "Combinações especiais para comemorar.",
      pastaImagens: "assets/images/kits/",
      visivel: false,
      status: "Em breve",
      produtos: []
    },
    {
      id: "bebidas",
      nome: "Bebidas",
      descricao: "Bebidas para acompanhar os doces.",
      pastaImagens: "assets/images/bebidas/",
      visivel: false,
      status: "Em breve",
      produtos: []
    },
    {
      id: "especiais",
      nome: "Edições especiais",
      descricao: "Criações para datas comemorativas e temporadas.",
      pastaImagens: "assets/images/especiais/",
      visivel: false,
      status: "Em breve",
      produtos: []
    }
  ]
};
