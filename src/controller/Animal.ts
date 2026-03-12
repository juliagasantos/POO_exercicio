import { Animal } from "../model/Animal";
import { AnimalRepository } from "../repository/AnimalRepository";

export class AnimalController implements AnimalRepository {

    private listarAnimal = new Array<Animal>();
    cadastrarAnimal(animal: Animal): void {
        this.listarAnimal.push(animal);
    }
    listarAnimais(): void {
        for (let animal of this.listarAnimal) {
            animal.visualizar();
        }
    }
}