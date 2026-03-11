import readlinesync = require("readline-sync");
import { Animal } from "./src/model/Animal";
import { Mamifero } from "./src/model/Mamifero";
import { Ave } from "./src/model/Ave";

export function main() {

    const cadastroAnimal = new Array<Animal>();

    let continuar = true;
    let opcao: number;

    do {

        console.log("\nMENU");
        console.log("1 - Cadastrar animal");
        console.log("2 - Listar animais");

        opcao = readlinesync.questionInt("Digite a opção desejada: ");

        switch (opcao) {

            case 1:

                console.log("Cadastre o animal");
                console.log("1 - Mamifero");
                console.log("2 - Ave");

                let opcaoAnimal = readlinesync.questionInt("Digite a opção desejada:");

                let animal: Animal;

                animal = opcaoAnimal == 1 ? new Mamifero() : new Ave();

                animal.nome = readlinesync.question("Digite o nome do animal: ");
                animal.idade = readlinesync.questionInt("Digite a idade do animal: ");
                animal.especie = readlinesync.question("Digite a especie do animal: ");
                animal.cor = readlinesync.question("Digite a cor do animal: ");

                if (animal instanceof Mamifero) {
                    animal.dente = readlinesync.question("Digite o dente do animal: ");
                }

                if (animal instanceof Ave) {
                    animal.voo = readlinesync.keyInYNStrict("O animal voa? ");
                }

                cadastroAnimal.push(animal);

                break;

            case 2:

                console.log("\nLista de animais:");

                for (let animal of cadastroAnimal) {
                    animal.visualizar();
                }

                break;

            default:
                console.log("Opção inválida!");
        }

        continuar = readlinesync.keyInYNStrict("\nDeseja continuar? ");

    } while (continuar);
}

main();