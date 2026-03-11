import readlinesync = require("readline-sync");
import { Animal } from "./src/model/Animal";
import { FORMERR } from "node:dns";

export function main() {
    const cadastroAnimal = new Array<Animal>();

    /*const animal = new Animal("Gato", 9, "Felino", "Amarelo", true);
    const animal1 = new Animal("Cachorro", 5, "Canino", "Preto", true);
    const animal2 = new Animal("Cachorro", 1, "Canino", "Caramelo", true);

    animal.nome = "Gatinho";
    console.log(animal1)
    console.log(animal2)*/


    let continuar = true;



    do {
        const animal = new Animal();
        animal.nome = readlinesync.question("Digite o nome do animal: ");
        animal.idade = readlinesync.questionInt("Digite a idade do animal: ");
        animal.especie = readlinesync.question("Digite a especie do animal: ");
        animal.cor = readlinesync.question("Digite a cor do animal: ");
        animal.ehCastrado = readlinesync.keyInYNStrict("O animal é castrado?");

        cadastroAnimal.push(animal)

        continuar = readlinesync.keyInYNStrict("Deseja cadastrar outro animal?: ");

    } while (continuar);

    for(let animal of cadastroAnimal){
        console.log(`Nome ${animal.nome}\nIdade ${animal.idade}\nEspecie ${animal.especie}\nCor ${animal.cor}\nÉ castrado: ${animal.ehCastrado}`);
        animal.visualizar();
    }
}



main();