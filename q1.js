// ======================================================
// Q1 - Resumo de Funcionários
// ======================================================
//
// Objetivo:
// Criar uma função que receba uma lista de funcionários
// e retorne um resumo contendo:
//
// - idade mínima
// - idade máxima
// - quantidade de mulheres
// - quantidade de homens
// - média salarial
//
// RESTRIÇÃO:
// Não usar laços de repetição (for, while, etc).
// Por isso utilizaremos o método reduce().
//
// ======================================================


// ------------------------------------------------------
// Lista de funcionários
// ------------------------------------------------------
//
// Cada funcionário é representado por um objeto.
//
// nome     -> nome do funcionário
// idade    -> idade do funcionário
// genero   -> "M" ou "F"
// salario  -> salário numérico
//
// ------------------------------------------------------

const funcionarios = [
  {
    nome: "Alice",
    idade: 40,
    genero: "F",
    salario: 6000
  },

  {
    nome: "Bruna",
    idade: 28,
    genero: "F",
    salario: 3200
  },

  {
    nome: "Carlos",
    idade: 51,
    genero: "M",
    salario: 7000
  }
];


// ------------------------------------------------------
// Função resumirFuncionarios
// ------------------------------------------------------
//
// Recebe:
// lista -> array de funcionários
//
// Retorna:
// objeto com estatísticas resumidas
//
// ------------------------------------------------------

function resumirFuncionarios(lista) {

  // ----------------------------------------------------
  // O reduce percorre o array acumulando informações.
  //
  // acumulador -> objeto que guarda os dados parciais
  // funcionario -> item atual do array
  // ----------------------------------------------------

  const resultado = lista.reduce(

    (acumulador, funcionario) => {

      // -----------------------------------------------
      // Atualiza idade mínima
      // Math.min pega o menor valor entre:
      // - idade mínima atual
      // - idade do funcionário atual
      // -----------------------------------------------

      acumulador.idade_min = Math.min(
        acumulador.idade_min,
        funcionario.idade
      );


      // -----------------------------------------------
      // Atualiza idade máxima
      // Math.max pega o maior valor
      // -----------------------------------------------

      acumulador.idade_max = Math.max(
        acumulador.idade_max,
        funcionario.idade
      );


      // -----------------------------------------------
      // Conta mulheres
      // Se genero === "F", soma 1
      // -----------------------------------------------

      if (funcionario.genero === "F") {
        acumulador.mulheres++;
      }


      // -----------------------------------------------
      // Conta homens
      // Se genero === "M", soma 1
      // -----------------------------------------------

      if (funcionario.genero === "M") {
        acumulador.homens++;
      }


      // -----------------------------------------------
      // Soma salários
      // -----------------------------------------------

      acumulador.soma_salarios += funcionario.salario;


      // -----------------------------------------------
      // Retorna acumulador atualizado
      // -----------------------------------------------

      return acumulador;

    },

    // ------------------------------------------------
    // Valor inicial do acumulador
    // ------------------------------------------------

    {
      idade_min: Infinity,
      idade_max: -Infinity,
      mulheres: 0,
      homens: 0,
      soma_salarios: 0
    }
  );


  // --------------------------------------------------
  // Calcula média salarial
  // --------------------------------------------------

  resultado.media_salarial =
    resultado.soma_salarios / lista.length;


  // --------------------------------------------------
  // Remove campo auxiliar
  // Não precisamos mais da soma dos salários
  // --------------------------------------------------

  delete resultado.soma_salarios;


  // --------------------------------------------------
  // Retorna resultado final
  // --------------------------------------------------

  return resultado;
}


// ------------------------------------------------------
// Executando a função
// ------------------------------------------------------

const resumo = resumirFuncionarios(funcionarios);


// ------------------------------------------------------
// Exibindo resultado
// ------------------------------------------------------

console.log(resumo);


/*

SAÍDA ESPERADA:

{
  idade_min: 28,
  idade_max: 51,
  mulheres: 2,
  homens: 1,
  media_salarial: 5400
}

*/