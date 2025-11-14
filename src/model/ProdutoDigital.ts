import { Produto } from "./Produto";

export class ProdutoDigital extends Produto{
    private _tamanhoArquivo: number;

    constructor(id: number, nome: string, preco: number, tamanhoArquivo: number){
        super(id, nome, preco);
        this._tamanhoArquivo = tamanhoArquivo;

}


public get tamanhoArquivo(): number {
        return this._tamanhoArquivo;

}

public set tamanhoArquivo(tamanhoArquivo: number){
    this._tamanhoArquivo = tamanhoArquivo;
}

public exibirDetalhes(): void {
        console.log(`Produto Digital: ${this.nome} - R$ ${this.preco.toFixed(2)} - Tamanho: ${this.tamanhoArquivo}MB`);


}
}






