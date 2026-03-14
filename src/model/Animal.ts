export abstract class Animal {
    private _nome!: string;
    private _idade!: number;
    private _especie!: string;
    private _cor!: string;
    private _ehCastrado!: boolean;
    private _id!: number;
    private _alimentado!: boolean;


    // constructor(
    //     nome?: string,
    //     idade?: number,
    //     especie?: string,
    //     cor?: string,
    //     ehCastrado?: boolean
    //     alimentado?: boolean
    // ) {
    //     this._nome = nome ?? "";
    //     this._idade = idade ?? 0;
    //     this._especie = especie ?? "";
    //     this._cor = cor ?? "";
    //     this._ehCastrado = ehCastrado ?? false;
    //     this._alimentado = alimentado ?? false;

    // }

    constructor(){};

    public get nome(): string {
        return this._nome;
    }
    public set nome(valor: string) {
        this._nome = valor
    }

    public get idade(): number {
        return this._idade;
    }
    public set idade(valor: number) {
        this._idade = valor
    }

    public get especie(): string {
        return this._especie;
    }
    public set especie(valor: string) {
        this._especie = valor
    }

    public get cor(): string {
        return this._cor;
    }
    public set cor(valor: string) {
        this._cor = valor
    }

    public get ehCastrado(): boolean {
        return this._ehCastrado;
    }
    public set ehCastrado(valor: boolean) {
        this._ehCastrado = valor
    }
    public get id(): number {
        return this._id;
    }
    public set id(valor: number) {
        this._id = valor
    }

    public get alimentado(): boolean {
        return this._alimentado;
    }
    public set alimentado(valor: boolean) {
        this._alimentado = valor
    }

    public abstract alimentar():void;


    public visualizar(): void {
        console.log("**** INFORMAÇÕES DO ANIMAL CADASTRADO ****")
        console.log(`\nID: ${this._id}\nNOME: ${this._nome}\nIDADE: ${this._idade}\nESPÉCIE: ${this._especie}\nCOR: ${this._cor}\nÉ CASTRADO: ${this._ehCastrado}\nALIMENTADO: ${this._alimentado}`);
    };
}