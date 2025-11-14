import { Produto } from "../model/Produto";

export interface IProdutoRepository {
    adicionar(produto: Produto): void;
    listar(): Produto[];
    buscarPorId(id: number): Produto| undefined;
    remover(id: number): void;
}