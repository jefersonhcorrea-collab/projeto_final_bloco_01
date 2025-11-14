import { Produto } from "./Produto";

export class ProdutoFisico extends Produto {
    private _peso: number;

    constructor(id: number, nome: string, preco: number, peso: number){
        super(id, nome, preco);
        this._peso = peso;

}

public get peso(): number {
        return this._peso;

}

public set peso(peso: number){
    this._peso = peso;
}


public exibirDetalhes(): void {
        console.log(`Produto Físico: ${this.nome} - R$ ${this.preco.toFixed(2)} - Peso: ${this.peso}kg`);
    }
    
}