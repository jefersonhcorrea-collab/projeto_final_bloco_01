import { Produto } from "../model/Produto";
import { IProdutoRepository } from "./IProdutoRepository";

export class ProdutoRepository implements IProdutoRepository{
    private _produtos: Produto[] = [];

    public adicionar(produto: Produto): void {
        this._produtos.push(produto)
        
    }

    public listar(): Produto[] {
        return this._produtos;
        
    }

   public buscarPorId(id: number): Produto | undefined {
    return this._produtos.find(p => p.id === id);
}

public remover(id: number): void {
    this._produtos = this._produtos.filter(p => p.id !== id);
}
}