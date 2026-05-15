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

function resumirFuncionarios(lista) {
  const resultado = lista.reduce(
    (acumulador, funcionario) => {
      acumulador.idade_min = Math.min(
        acumulador.idade_min,
        funcionario.idade
      );

      acumulador.idade_max = Math.max(
        acumulador.idade_max,
        funcionario.idade
      );

      if (funcionario.genero === "F") {
        acumulador.mulheres++;
      }

      if (funcionario.genero === "M") {
        acumulador.homens++;
      }

      acumulador.soma_salarios += funcionario.salario;

      return acumulador;
    },
    {
      idade_min: Infinity,
      idade_max: -Infinity,
      mulheres: 0,
      homens: 0,
      soma_salarios: 0
    }
  );

  resultado.media_salarial =
    resultado.soma_salarios / lista.length;

  delete resultado.soma_salarios;

  return resultado;
}

const resumo = resumirFuncionarios(funcionarios);

console.log(resumo);