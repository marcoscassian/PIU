// ======================================================
// Q2 - Sistema de Controle de Estoque
// ======================================================
//
// Objetivo:
//
// Criar um sistema orientado a objetos que:
//
// - Possui uma lista de itens
// - Permite abastecer itens
// - Permite retirar itens
// - Não permite IDs duplicados
// - Registra operações realizadas
// - Lança erro quando retirada for inválida
//
// ======================================================



// ======================================================
// Classe Item
// ======================================================
//
// Representa um item do estoque.
//
// Cada item possui:
//
// - id
// - descricao
// - quantidade
//
// ======================================================

class Item {

  // ----------------------------------------------------
  // Método construtor
  // ----------------------------------------------------
  //
  // É executado quando criamos um novo objeto Item
  //
  // Exemplo:
  // new Item(1, "Pincel", 20)
  //
  // ----------------------------------------------------

  constructor(id, descricao, quantidade) {

    // ID do item
    this.id = id;

    // Descrição do item
    this.descricao = descricao;

    // Quantidade disponível
    this.quantidade = quantidade;
  }
}



// ======================================================
// Classe Estoque
// ======================================================
//
// Responsável por:
//
// - armazenar itens
// - abastecer itens
// - retirar itens
// - registrar movimentações
//
// ======================================================

class Estoque {

  // ----------------------------------------------------
  // Construtor da classe
  // ----------------------------------------------------

  constructor() {

    // Array que armazenará os itens
    this.itens = [];

    // Array de registros de operações
    this.registros = [];
  }



  // ====================================================
  // Método abastecer(item)
  // ====================================================
  //
  // Adiciona itens ao estoque.
  //
  // Regras:
  //
  // - Se o item NÃO existir:
  //      adiciona novo item
  //
  // - Se o item JÁ existir:
  //      soma as quantidades
  //      preserva descrição antiga
  //
  // ====================================================

  abastecer(item) {

    // -----------------------------------------------
    // Procura item com mesmo ID
    // find retorna:
    // - objeto encontrado
    // - undefined caso não exista
    // -----------------------------------------------

    const itemExistente = this.itens.find(
      elemento => elemento.id === item.id
    );


    // -----------------------------------------------
    // Se já existir:
    // soma quantidade
    // -----------------------------------------------

    if (itemExistente) {

      itemExistente.quantidade += item.quantidade;

    } else {

      // ---------------------------------------------
      // Caso não exista:
      // adiciona novo item no array
      // ---------------------------------------------

      this.itens.push(item);
    }


    // -----------------------------------------------
    // Adiciona registro da operação
    // -----------------------------------------------

    this.registros.push(
      `Abasteceu ${item.quantidade}un. de #${item.id}`
    );
  }



  // ====================================================
  // Método retirar(id, quantidade)
  // ====================================================
  //
  // Remove itens do estoque.
  //
  // Regras:
  //
  // - Item precisa existir
  // - Deve haver quantidade suficiente
  // - Caso contrário:
  //      throw erro
  //
  // ====================================================

  retirar(id, quantidade) {

    // -----------------------------------------------
    // Procura item pelo ID
    // -----------------------------------------------

    const item = this.itens.find(
      elemento => elemento.id === id
    );


    // -----------------------------------------------
    // Verifica se item existe
    // -----------------------------------------------

    if (!item) {

      throw new Error(
        `Erro: item #${id} não existe no estoque`
      );
    }


    // -----------------------------------------------
    // Verifica se há quantidade suficiente
    // -----------------------------------------------

    if (item.quantidade < quantidade) {

      throw new Error(
        `Erro: quantidade insuficiente do item #${id}`
      );
    }


    // -----------------------------------------------
    // Remove quantidade do estoque
    // -----------------------------------------------

    item.quantidade -= quantidade;


    // -----------------------------------------------
    // Registra operação
    // -----------------------------------------------

    this.registros.push(
      `Retirou -${quantidade}un. de #${id}`
    );
  }



  // ====================================================
  // Método exibirEstoque()
  // ====================================================
  //
  // Mostra todos os itens do estoque
  //
  // ====================================================

  exibirEstoque() {

    console.log("\n========== ESTOQUE ==========");

    this.itens.forEach(item => {

      console.log(
        `ID: ${item.id} | ` +
        `Descrição: ${item.descricao} | ` +
        `Quantidade: ${item.quantidade}un.`
      );

    });

  }



  // ====================================================
  // Método exibirRegistros()
  // ====================================================
  //
  // Mostra histórico de operações
  //
  // ====================================================

  exibirRegistros() {

    console.log("\n========== REGISTROS ==========");

    this.registros.forEach(registro => {
      console.log(registro);
    });

  }

}




// ======================================================
// PROGRAMA PRINCIPAL
// ======================================================
//
// Aqui testamos o sistema.
//
// ======================================================


// ------------------------------------------------------
// Cria estoque
// ------------------------------------------------------

const estoque = new Estoque();



// ------------------------------------------------------
// ABASTECIMENTO
// ------------------------------------------------------

estoque.abastecer(
  new Item(1, "Caixa de Tintas", 40)
);

estoque.abastecer(
  new Item(2, "Pincel", 20)
);

estoque.abastecer(
  new Item(3, "Papel", 500)
);

estoque.abastecer(
  new Item(4, "Tesoura", 15)
);


// ------------------------------------------------------
// ID repetido
// Soma quantidade automaticamente
// ------------------------------------------------------

estoque.abastecer(
  new Item(2, "Pincel", 10)
);



// ------------------------------------------------------
// RETIRADAS
// ------------------------------------------------------

estoque.retirar(1, 10);

estoque.retirar(2, 30);

estoque.retirar(4, 10);



// ------------------------------------------------------
// Tentativa inválida
// Deve lançar erro
//
// try -> tenta executar
// catch -> captura erro
// ------------------------------------------------------

try {

  estoque.retirar(4, 10);

} catch (erro) {

  console.log("\nERRO CAPTURADO:");
  console.log(erro.message);
}



// ------------------------------------------------------
// Retirada válida
// ------------------------------------------------------

estoque.retirar(4, 5);




// ======================================================
// EXIBIÇÃO FINAL
// ======================================================

estoque.exibirEstoque();

estoque.exibirRegistros();




/*

========================================================
SAÍDA ESPERADA
========================================================


ERRO CAPTURADO:
Erro: quantidade insuficiente do item #4


========== ESTOQUE ==========

ID: 1 | Descrição: Caixa de Tintas | Quantidade: 30un.

ID: 2 | Descrição: Pincel | Quantidade: 0un.

ID: 3 | Descrição: Papel | Quantidade: 500un.

ID: 4 | Descrição: Tesoura | Quantidade: 0un.



========== REGISTROS ==========

Abasteceu 40un. de #1

Abasteceu 20un. de #2

Abasteceu 500un. de #3

Abasteceu 15un. de #4

Abasteceu 10un. de #2

Retirou -10un. de #1

Retirou -30un. de #2

Retirou -10un. de #4

Retirou -5un. de #4


========================================================

*/