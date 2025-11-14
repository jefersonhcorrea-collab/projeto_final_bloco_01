import readlinesync = require("readline-sync");
import { ProdutoFisico } from "./src/model/ProdutoFisico";
import { ProdutoDigital } from "./src/model/ProdutoDigital";
import { ProdutoController } from "./src/controller/Controller";
import { ProdutoRepository } from "./src/repository/ProdutoRepository";

const repository = new ProdutoRepository();
const controller = new ProdutoController(repository);

function main() {

    let opcao: number;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                JOTA E-Commerce                      ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Atualizar Produtos                   ");
        console.log("            4 - Excluir Produtos                     ");
        console.log("            5 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");

        opcao = readlinesync.questionInt("\nEscolha uma opcao: ");


        switch (opcao) {
            case 1:
                cadastrarProduto();
                break;
            case 2:
                controller.listar();
                break;
            case 3:
                atualizarProduto();
                break;

            case 4:
                excluirProduto();
                break;
            case 5:
                console.log("\nA JOTA E-Commerce agradece pela preferência!");
                process.exit(0);
            default:
                console.log("\nOpção inválida!");
        }
        readlinesync.question("\nPressione Enter para continuar...");
    }
}

function cadastrarProduto() {
    console.log("\nCadastrar Produto");
    const id = readlinesync.questionInt("ID: ");
    const nome = readlinesync.question("Nome: ");
    const preco = readlinesync.questionFloat("Preco: ");
    const tipo = readlinesync.questionInt("Tipo (1-Fisico, 2-Digital): ");


    if (tipo === 1) {
        const peso = readlinesync.questionFloat("Peso (kg): ");
        controller.cadastrar(new ProdutoFisico(id, nome, preco, peso));
    } else {
        const tamanhoArquivo = readlinesync.questionFloat("Tamanho do arquivo (MB): ");
        controller.cadastrar(new ProdutoDigital(id, nome, preco, tamanhoArquivo));
    }
}

function atualizarProduto() {
    console.log("\nAtualizar Produto");
    const id = readlinesync.questionInt("ID do produto a atualizar: ");
    const nome = readlinesync.question("Novo nome: ");
    const preco = readlinesync.questionFloat("Novo preco: ");
    const tipo = readlinesync.questionInt("Tipo (1-Fisico, 2-Digital): ");

    if (tipo === 1) {
        const peso = readlinesync.questionFloat("Peso (kg): ");
        controller.atualizar(id, new ProdutoFisico(id, nome, preco, peso));
    } else {
        const tamanhoArquivo = readlinesync.questionFloat("Tamanho do arquivo (MB): ");
        controller.atualizar(id, new ProdutoDigital(id, nome, preco, tamanhoArquivo));
    }
}

function excluirProduto() {
    console.log("\nExcluir Produto");
    const id = readlinesync.questionInt("ID do produto a excluir: ");
    controller.remover(id);
}


export function sobre(): void {
    console.log("\n****************************************************");
    console.log("Projeto Desenvolvido por: Jeferson Corrêa");
    console.log("Email- jefersonc@genstudents.org");
    console.log("github.com/jefersonhcorrea-collab");
    console.log("****************************************************");
}

main();