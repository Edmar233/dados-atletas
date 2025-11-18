class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    obtemNomeAtleta(){
        return this.nome;
    }

    obtemIdadeAtleta(){
        return this.idade;
    }

    obtemPesoAtleta(){
        return this.peso;
    }

    obtemNotasAtleta(){
        return this.notas;
    }

    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11 ){
            return "Infantil";
        }else if (this.idade >= 12 && this.idade <= 13 ){
            return "Juvenil";
        }else if (this.idade >= 14 && this.idade <= 15 ){
            return "Intermediário";
        }else if (this.idade > 15 && this.idade <= 30 ){
            return "Adulto";
        }
            return "Sem categoria";
    }
    
    calculaIMC(){
        return  (this.peso /(this.altura * this.altura));
    }

    calculaMediaValida(){
        let notas = atleta.notas.sort();

        let notasOrdenadas = notas.slice().sort((a, b) => a - b);
        let notasSemMaiorMenor = notasOrdenadas.slice(1,4)       

        let soma = notasSemMaiorMenor.reduce((total, nota) => total + nota, 0);
        let media = soma / notasSemMaiorMenor.length;
        return media
    }

    obtemMediaValida(){
        return this.calculaMediaValida()
    }
}

const atleta = new Atleta ("Edmar Fonsêca", 30, 80, 1.70, [10,9.34,8.42,10,7.88]);

console.log(`Nome: ${atleta.obtemNomeAtleta()}`)
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`)
console.log(`Peso: ${atleta.obtemPesoAtleta()}`)
console.log(`Altura: ${atleta.altura}`)
console.log(`Notas: ${atleta.obtemNotasAtleta()}`)
console.log(`Categoria: ${atleta.calculaCategoria()}`);
console.log(`IMC: ${atleta.calculaIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()} `)
