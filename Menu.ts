import readlinesync = require("readline-sync");
import { Animal } from "./src/model/Animal";
import { Mamifero } from "./src/model/Mamifero";
import { Ave } from "./src/model/Ave";
import { AnimalController } from "./src/controller/AnimalController";

export function main() {

    const cadastroAnimal = new Array<Animal>();

    let animalController = new AnimalController();

    let continuar: boolean = true;
    let opcao: number;

    do {

        console.log("\nMENU");
        console.log("\n1 - Cadastrar animal\n2 - Listar animais\n3 - Atualizar animal\n4 - Remover animal");

        opcao = readlinesync.questionInt("Digite a opção desejada: ");
        let animal: Animal;

        switch (opcao) {

            case 1:

                console.log("Cadastre o animal");
                console.log("1 - Mamifero \n2 - Ave");

                let opcaoAnimal = readlinesync.questionInt("Digite a opção desejada: ");

                animal = opcaoAnimal == 1 ? new Mamifero() : new Ave();

                animal.id = readlinesync.questionInt("Digite o id do animal: ");
                animal.nome = readlinesync.question("Digite o nome do animal: ");
                animal.idade = readlinesync.questionInt("Digite a idade do animal: ");
                animal.especie = readlinesync.question("Digite a especie do animal: ");
                animal.ehCastrado = readlinesync.keyInYNStrict("Digite se o animal é castrado: ");
                animal.cor = readlinesync.question("Digite a cor do animal: ");

                if (animal instanceof Mamifero) {
                    animal.dente = readlinesync.question("Digite o dente do animal: ");
                    animal.alimentar();
                }

                if (animal instanceof Ave) {
                    animal.voo = readlinesync.keyInYNStrict("O animal voa? ");
                    animal.alimentar();
                }

                animalController.cadastrarAnimal(animal);

                break;

            case 2:
                animalController.listarAnimais();

                break;

            case 3:
                try {
                    console.log("Atualizar animal\n1 - Mamifero \n2 - Ave");

                    let opcaoAnimal1 = readlinesync.questionInt("Digite a opção desejada: ");


                    animal = opcaoAnimal1 == 1 ? new Mamifero() : new Ave();

                    animal.id = readlinesync.questionInt("Digite o id do animal cadastrado: ");
                    animal.nome = readlinesync.question("Digite o nome do animal: ");
                    animal.idade = readlinesync.questionInt("Digite a idade do animal: ");
                    animal.especie = readlinesync.question("Digite a especie do animal: ");
                    animal.ehCastrado = readlinesync.keyInYNStrict("Digite se o animal é castrado: ");
                    animal.cor = readlinesync.question("Digite a cor do animal: ");

                    if (animal instanceof Mamifero) {
                        animal.dente = readlinesync.question("Digite o dente do animal: ");
                        animal.alimentar();
                    }

                    if (animal instanceof Ave) {
                        animal.voo = readlinesync.keyInYNStrict("O animal voa? ");
                        animal.alimentar();
                    }
                    animalController.atualizarAnimal(animal);
                } catch (error) {
                    console.log(error)
                }

                break;

            case 4:
                animalController.removerAnimal(readlinesync.questionInt("Digite o id do animal que deseja deletar: "))
                break;
            default:
                console.log("Opção inválida!");
        }

        continuar = readlinesync.keyInYNStrict("\nDeseja continuar? ");

    } while (continuar);
}

main();