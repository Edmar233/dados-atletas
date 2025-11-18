# dados-atletas
Projeto de certificação 2 – Dados dos atletas

Projeto: Sistema de Avaliação de Atletas

Este projeto implementa uma classe Atleta, capaz de armazenar dados pessoais, calcular métricas físicas e processar notas de avaliações esportivas. Ele foi desenvolvido para fins de estudo envolvendo POO (Programação Orientada a Objetos), cálculo de médias, manipulação de arrays e organização de dados.

📌 Funcionalidades Principais

A classe Atleta oferece os seguintes recursos:

🔹 1. Armazenamento de Dados

Cada atleta possui:

Nome

Idade

Peso

Altura

Notas (array de números)

🔹 2. Métodos de Acesso (Getters)

obtemNomeAtleta() – retorna o nome do atleta

obtemIdadeAtleta() – retorna a idade

obtemPesoAtleta() – retorna o peso

obtemNotasAtleta() – retorna o array de notas

🔹 3. Categoria por Idade

O método calculaCategoria() classifica o atleta nas categorias:

Idade	Categoria
9–11	Infantil
12–13	Juvenil
14–15	Intermediário
16–30	Adulto
Outros	Sem categoria
🔹 4. Cálculo de IMC

Usa a fórmula:

IMC = peso / (altura * altura)

Método: calculaIMC()

🔹 5. Cálculo da Média Válida de Notas

A média válida descarta a maior e a menor nota do atleta.

Etapas realizadas:

Ordena as notas em ordem crescente.

Remove a menor e a maior.

Soma as notas restantes.

Calcula a média.

Métodos envolvidos:

calculaMediaValida()

obtemMediaValida()

📂 Estrutura do Código

A classe Atleta possui todos os métodos necessários para gerenciamento dos dados:

class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }


    obtemNomeAtleta(){ return this.nome; }
    obtemIdadeAtleta(){ return this.idade; }
    obtemPesoAtleta(){ return this.peso; }
    obtemNotasAtleta(){ return this.notas; }


    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11) return "Infantil";
        else if (this.idade >= 12 && this.idade <= 13) return "Juvenil";
        else if (this.idade >= 14 && this.idade <= 15) return "Intermediário";
        else if (this.idade > 15 && this.idade <= 30) return "Adulto";
        return "Sem categoria";
    }


    calculaIMC(){
        return (this.peso /(this.altura * this.altura));
    }


    calculaMediaValida(){
        let notasOrdenadas = this.notas.slice().sort((a, b) => a - b);
        let notasSemMaiorMenor = notasOrdenadas.slice(1, notasOrdenadas.length - 1);
        let soma = notasSemMaiorMenor.reduce((total, nota) => total + nota, 0);
        return soma / notasSemMaiorMenor.length;
    }


    obtemMediaValida(){
        return this.calculaMediaValida();
    }
}
▶️ Exemplo de Uso
const atleta = new Atleta("Edmar Fonsêca", 30, 80, 1.70, [10,9.34,8.42,10,7.88]);


console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.altura}`);
console.log(`Notas: ${atleta.obtemNotasAtleta()}`);
console.log(`Categoria: ${atleta.calculaCategoria()}`);
console.log(`IMC: ${atleta.calculaIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()}`);
🎯 Objetivo do Projeto

Este projeto serve como base para estudos sobre:

Programação Orientada a Objetos

Manipulação e processamento de arrays

Estruturação de código em JavaScript

Cálculo de métricas estatísticas

👤 Autor

Projeto desenvolvido para fins educacionais e aprimoramento de lógica e JavaScript.