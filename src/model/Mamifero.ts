import { Animal } from "./Animal";

export class Mamifero extends Animal {

    private _dente!: string;

    // constructor(dente: string) {
    //     super(); //isso aqui quer dizer que estou usando todas as características da classe Animal
    //     this._dente = dente;
    // }

    constructor() { super(); }

    //não precisamos criar todos os getters e setters, porque já tem na classe progenitora, aqui só pro dente

    public get dente(): string {
        return this._dente;
    }

    public set dente(valor: string) {
        this._dente = valor;
    }

    public alimentar(): void {
        this.alimentado = true;
        console.log(`O animal ${this.nome} [mamifero] foi alimentado com frutinhas`)
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Dentre: ${this._dente}`)
    }
}