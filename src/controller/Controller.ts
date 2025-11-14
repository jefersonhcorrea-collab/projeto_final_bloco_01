import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController {
    private repository: ProdutoRepository;

    constructor(repository: ProdutoRepository) {
        this.repository = repository;
    }

    public cadastrar(produto: Produto): void {
        try {
            this.repository.adicionar(produto);
            console.log("\nProduto cadastrado com sucesso!");
        } catch (error: any) {
            console.error(`Erro ao cadastrar produto: ${error.message}`);
        }
    }

    public listar(): void {
        const produtos = this.repository.listar();  
        if (produtos.length === 0) {
            console.log("\nNenhum produto cadastrado.");
        } else {
            console.log("\nLista de Produtos:");
            produtos.forEach(p => p.exibirDetalhes());
        }
    }

    public atualizar(id: number, produtoAtualizado: Produto): void {
        try {
            this.repository.atualizar(id, produtoAtualizado);
            console.log("\nProduto atualizado com sucesso!");
        } catch (error: any) {
            console.error(`Erro ao atualizar produto: ${error.message}`);
        }
    }

    public remover(id: number): void {
        try {
            this.repository.remover(id);
            console.log("\nProduto removido com sucesso!");
        } catch (error: any) {
            console.error(`Erro ao remover produto: ${error.message}`);
        }
    }
}