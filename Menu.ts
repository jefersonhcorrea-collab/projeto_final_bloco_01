import readlinesync = require("readline-sync");

export function main() {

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
       
        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 5) {
            console.log("\nMuito Obrigado pela preferência!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar Produtos\n\n");

                break;
            case 2:
                console.log("\n\nListar Produtos\n\n");

                break;
            case 3:
                console.log("\n\nAtualizar Produtos\n\n");

                break;
            case 4:
                console.log("\n\nExcluir Produtos\n\n");

                break;
            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }

}


export function sobre(): void {
    console.log("\n****************************************************");
    console.log("Projeto Desenvolvido por: Jeferson Corrêa");
    console.log("Email- jefersonc@genstudents.org");
    console.log("github.com/jefersonhcorrea-collab");
    console.log("****************************************************");
}

main();