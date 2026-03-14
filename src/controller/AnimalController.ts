import { error } from "node:console";
import { Animal } from "../model/Animal";
import { AnimalRepository } from "../repository/AnimalRepository";

export class AnimalController implements AnimalRepository {

    private listaAnimal = new Array<Animal>();
    cadastrarAnimal(animal: Animal): void {
        this.listaAnimal.push(animal);
    }
    listarAnimais(): void {
        for (let animal of this.listaAnimal) {
            animal.visualizar();
        }
    }

    atualizarAnimal(animal: Animal): void {
        let cont: number = 0;
        for (let indice of this.listaAnimal) {
            if (indice.id == animal.id) {
                this.listaAnimal[cont] = animal;
            }
            cont++;
        }
    }

    removerAnimal(id: number): void {

        try {
            let cont: number = 0;
            let encontrado: boolean = false;

            for (let animal of this.listaAnimal) {
                if (animal.id == id) {
                    this.listaAnimal.splice(cont)
                    console.log("Animal removido com sucesso!")
                    encontrado = true;
                    break;
                }
                cont++
                if (!encontrado) {
                    throw new Error("Animal não encontrado")
                }
            }
        } catch (error: any) {
            console.log(error.message)
        }
    }
}