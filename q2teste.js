class Item {
  constructor(id, descricao, quantidade) {
    this.id = id;
    this.descricao = descricao;
    this.quantidade = quantidade;
  }
}

class Estoque {
  constructor() {
    this.itens = [];
    this.registros = [];
  }

  abastecer(item) {
    const itemExistente = this.itens.find(
      elemento => elemento.id === item.id
    );

    if (itemExistente) {
      itemExistente.quantidade += item.quantidade;
    } else {
      this.itens.push(item);
    }

    this.registros.push(
      `Abasteceu ${item.quantidade}un. de #${item.id}`
    );
  }

  retirar(id, quantidade) {
    const item = this.itens.find(
      elemento => elemento.id === id
    );

    if (!item) {
      throw new Error(
        `Erro: item #${id} não existe no estoque`
      );
    }

    if (item.quantidade < quantidade) {
      throw new Error(
        `Erro: quantidade insuficiente do item #${id}`
      );
    }

    item.quantidade -= quantidade;

    this.registros.push(
      `Retirou -${quantidade}un. de #${id}`
    );
  }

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

  exibirRegistros() {
    console.log("\n========== REGISTROS ==========");

    this.registros.forEach(registro => {
      console.log(registro);
    });
  }
}

const estoque = new Estoque();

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

estoque.abastecer(
  new Item(2, "Pincel", 10)
);

estoque.retirar(1, 10);

estoque.retirar(2, 30);

estoque.retirar(4, 10);

try {
  estoque.retirar(4, 10);
} catch (erro) {
  console.log("\nERRO CAPTURADO:");
  console.log(erro.message);
}

estoque.retirar(4, 5);

estoque.exibirEstoque();

estoque.exibirRegistros();