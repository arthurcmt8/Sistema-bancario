const prompt = require("prompt-sync")();

let contas = [];
let proximoNumero = 1;

function buscarConta(numero) {
    for (let i = 0; i < contas.length; i++) {
        if (contas[i].numero == numero) {
            return contas[i];
        }
    }

    return null;
}

while (true) {

    console.log("\n===== BANCO =====");
    console.log("1 - Criar conta");
    console.log("2 - Depositar");
    console.log("3 - Sacar");
    console.log("4 - Transferir");
    console.log("5 - Consultar saldo");
    console.log("6 - Ver extrato");
    console.log("7 - Listar contas");
    console.log("0 - Sair");

    let opcao = prompt("Escolha: ");

    if (opcao == 1) {

        let nome = prompt("Nome do cliente: ");

        let conta = {
            numero: proximoNumero,
            nome: nome,
            saldo: 0,
            extrato: []
        };

        contas.push(conta);

        console.log("Conta criada!");
        console.log("Número da conta: " + proximoNumero);

        proximoNumero++;

    }

    else if (opcao == 2) {

        let numero = prompt("Número da conta: ");

        let conta = buscarConta(numero);

        if (conta == null) {
            console.log("Conta não encontrada.");
        } else {

            let valor = Number(prompt("Valor do depósito: "));

            if (valor > 0) {
                conta.saldo += valor;
                conta.extrato.push("Depósito: R$ " + valor);
                console.log("Depósito realizado.");
            } else {
                console.log("Valor inválido.");
            }

        }

    }

    else if (opcao == 3) {

        let numero = prompt("Número da conta: ");

        let conta = buscarConta(numero);

        if (conta == null) {
            console.log("Conta não encontrada.");
        } else {

            let valor = Number(prompt("Valor do saque: "));

            if (valor <= conta.saldo && valor > 0) {

                conta.saldo -= valor;

                conta.extrato.push("Saque: R$ " + valor);

                console.log("Saque realizado.");

            } else {

                console.log("Saldo insuficiente.");

            }

        }

    }

    else if (opcao == 4) {

        let origem = prompt("Conta origem: ");
        let destino = prompt("Conta destino: ");

        let contaOrigem = buscarConta(origem);
        let contaDestino = buscarConta(destino);

        if (contaOrigem == null || contaDestino == null) {

            console.log("Conta inválida.");

        } else {

            let valor = Number(prompt("Valor: "));

            if (valor <= contaOrigem.saldo && valor > 0) {

                contaOrigem.saldo -= valor;
                contaDestino.saldo += valor;

                contaOrigem.extrato.push("Transferência enviada: R$ " + valor);
                contaDestino.extrato.push("Transferência recebida: R$ " + valor);

                console.log("Transferência realizada.");

            } else {

                console.log("Saldo insuficiente.");

            }

        }

    }

    else if (opcao == 5) {

        let numero = prompt("Número da conta: ");

        let conta = buscarConta(numero);

        if (conta == null) {

            console.log("Conta não encontrada.");

        } else {

            console.log("Cliente: " + conta.nome);
            console.log("Saldo: R$ " + conta.saldo);

        }

    }

    else if (opcao == 6) {

        let numero = prompt("Número da conta: ");

        let conta = buscarConta(numero);

        if (conta == null) {

            console.log("Conta não encontrada.");

        } else {

            console.log("\n===== EXTRATO =====");

            if (conta.extrato.length == 0) {

                console.log("Nenhuma movimentação.");

            } else {

                for (let i = 0; i < conta.extrato.length; i++) {

                    console.log(conta.extrato[i]);

                }

            }

        }

    }

    else if (opcao == 7) {

        console.log("\n===== CONTAS =====");

        if (contas.length == 0) {

            console.log("Nenhuma conta cadastrada.");

        } else {

            for (let i = 0; i < contas.length; i++) {

                console.log(
                    "Conta: " +
                    contas[i].numero +
                    " | Cliente: " +
                    contas[i].nome +
                    " | Saldo: R$ " +
                    contas[i].saldo
                );

            }

        }

    }

    else if (opcao == 0) {

        console.log("Encerrando sistema...");
        break;

    }

    else {

        console.log("Opção inválida.");

    }

}