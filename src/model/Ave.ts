import { Animal } from "./Animal";

export class Ave extends Animal { //aqui estamos fazendo a herança, Ave vai herdar todas as características de Animal
    private _voo!: boolean;

    constructor() { super(); }


    public get voo(): boolean {
        return this._voo;
    }

    public set voo(valor: boolean) {
        this._voo = valor;
    }
    

    public alimentar(): void {
        this.alimentado = true;
        console.log(`O animal ${this.nome} [ave] foi alimentado com frutas`)
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Voo: ${this._voo}`)
    }
}