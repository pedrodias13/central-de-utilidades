
function calcularDesconto() {
    const precoOriginal = Number(prompt("Digite o preço original do produto:"));

    if (!Number.isFinite(precoOriginal) || precoOriginal <= 0) {
        alert("Digite um preço válido!");
        return;
    }

    const percentualDesconto = Number(prompt("Digite o percentual de desconto:"));

    if (!Number.isFinite(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        alert("Digite um desconto entre 0 e 100%!");
        return;
    }

    const valorEconomizado = precoOriginal * percentualDesconto / 100;
    const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);

    alert(
        "CALCULADORA DE DESCONTOS\n\n" +
        "Preço original: " + precoOriginal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        "\nDesconto: " + percentualDesconto + "%" +
        "\nValor economizado: " + valorEconomizado.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        "\nPreço final: " + precoFinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    );
}

function calcularPrecoFinal(preco, desconto) {
    const valorDesconto = preco * desconto / 100;
    return preco - valorDesconto;
}


// CALCULADORA DE PARCELAS

function calcularParcelas() {
    const valorTotal = Number(prompt("Digite o valor total da compra:"));

    if (!Number.isFinite(valorTotal) || valorTotal <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    const quantidadeParcelas = Number(prompt("Em quantas parcelas deseja dividir?"));

    if (!Number.isInteger(quantidadeParcelas) || quantidadeParcelas <= 0) {
        alert("Digite uma quantidade de parcelas válida!");
        return;
    }

    const valorParcela = valorTotal / quantidadeParcelas;

    alert(
        "CALCULADORA DE PARCELAS\n\n" +
        "Valor total: " + valorTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        "\nQuantidade de parcelas: " + quantidadeParcelas +
        "\nValor de cada parcela: " + valorParcela.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    );
}


// SIMULADOR DE INVESTIMENTOS

function simularInvestimento() {
    const investimentoInicial = Number(prompt("Digite o valor do investimento inicial:"));

    if (!Number.isFinite(investimentoInicial) || investimentoInicial < 0) {
        alert("Digite um valor inicial válido!");
        return;
    }

    const aporteMensal = Number(prompt("Digite o valor que deseja investir por mês:"));

    if (!Number.isFinite(aporteMensal) || aporteMensal < 0) {
        alert("Digite um valor mensal válido!");
        return;
    }

    const taxaJuros = Number(prompt("Digite a taxa de juros mensal (%):"));

    if (!Number.isFinite(taxaJuros) || taxaJuros < 0) {
        alert("Digite uma taxa de juros válida!");
        return;
    }

    const meses = Number(prompt("Por quantos meses deseja investir?"));

    if (!Number.isInteger(meses) || meses <= 0) {
        alert("Digite uma quantidade de meses válida!");
        return;
    }

    let saldo = investimentoInicial;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + (saldo * taxaJuros / 100);
        saldo = saldo + aporteMensal;
    }

    const totalInvestido = investimentoInicial + (aporteMensal * meses);
    const rendimento = saldo - totalInvestido;

    alert(
        "SIMULADOR DE INVESTIMENTOS\n\n" +
        "Saldo final: " + saldo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        "\nTotal investido: " + totalInvestido.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        "\nRendimento: " + rendimento.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    );
}


// DIVISOR DE DESPESAS

function dividirDespesas() {
    let totalDespesas = 0;
    let valorDespesa;

    do {
        const entrada = prompt("Digite o valor de uma despesa (ou 0 para finalizar):");

        if (entrada === null) {
            return;
        }

        valorDespesa = Number(entrada);

        if (!Number.isFinite(valorDespesa) || valorDespesa < 0) {
            alert("Digite um valor válido ou 0 para finalizar!");
            valorDespesa = -1;
        } else {
            totalDespesas += valorDespesa;
        }

    } while (valorDespesa !== 0);

    if (totalDespesas <= 0) {
        alert("Nenhuma despesa foi registrada!");
        return;
    }

    const quantidadePessoas = Number(prompt("Quantas pessoas vão dividir as despesas?"));

    if (!Number.isInteger(quantidadePessoas) || quantidadePessoas <= 0) {
        alert("Digite uma quantidade de pessoas válida!");
        return;
    }

    const valorPorPessoa = totalDespesas / quantidadePessoas;

    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "Total das despesas: " + totalDespesas.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
        "\nQuantidade de pessoas: " + quantidadePessoas +
        "\nValor para cada pessoa: " + valorPorPessoa.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    );
}
