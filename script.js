
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function calcularPrecoFinal(preco, desconto) {
    const valorDesconto = preco * desconto / 100;
    return preco - valorDesconto;
}

function calcularTotalDespesas(listaDespesas) {
    let total = 0;

    for (const despesa of listaDespesas) {
        total += despesa.valor;
    }

    return total;
}

const formDesconto = document.getElementById("formDesconto");

if (formDesconto) {
    formDesconto.addEventListener("submit", function(event) {
        event.preventDefault();

        const precoOriginal = Number(document.getElementById("precoOriginal").value);
        const percentualDesconto = Number(document.getElementById("percentualDesconto").value);
        const resultado = document.getElementById("resultadoDesconto");

        if (precoOriginal <= 0 || percentualDesconto < 0 || percentualDesconto > 100) {
            resultado.textContent = "Confira os valores informados.";
            return;
        }

        const valorEconomizado = precoOriginal * percentualDesconto / 100;
        const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);

        resultado.innerHTML = `
            <h3>Resultado do cálculo</h3>
            <p>Preço original: ${formatarMoeda(precoOriginal)}</p>
            <p>Desconto: ${percentualDesconto}%</p>
            <p>Valor economizado: ${formatarMoeda(valorEconomizado)}</p>
            <p>Preço final: ${formatarMoeda(precoFinal)}</p>
        `;
    });
}

const formParcelas = document.getElementById("formParcelas");

if (formParcelas) {
    formParcelas.addEventListener("submit", function(event) {
        event.preventDefault();

        const valorTotal = Number(document.getElementById("valorTotal").value);
        const quantidadeParcelas = Number(document.getElementById("quantidadeParcelas").value);
        const resultado = document.getElementById("resultadoParcelas");

        if (valorTotal <= 0 || !Number.isInteger(quantidadeParcelas) || quantidadeParcelas <= 0) {
            resultado.textContent = "Confira os valores informados.";
            return;
        }

        const valorParcela = valorTotal / quantidadeParcelas;

        resultado.innerHTML = `
            <h3>Resultado do cálculo</h3>
            <p>Valor total: ${formatarMoeda(valorTotal)}</p>
            <p>Quantidade de parcelas: ${quantidadeParcelas}</p>
            <p>Valor de cada parcela: ${formatarMoeda(valorParcela)}</p>
        `;
    });
}

const formInvestimentos = document.getElementById("formInvestimentos");

if (formInvestimentos) {
    formInvestimentos.addEventListener("submit", function(event) {
        event.preventDefault();

        const investimentoInicial = Number(document.getElementById("investimentoInicial").value);
        const aporteMensal = Number(document.getElementById("aporteMensal").value);
        const taxaJuros = Number(document.getElementById("taxaJuros").value);
        const meses = Number(document.getElementById("meses").value);
        const resultado = document.getElementById("resultadoInvestimentos");

        if (
            investimentoInicial < 0 ||
            aporteMensal < 0 ||
            taxaJuros < 0 ||
            !Number.isInteger(meses) ||
            meses <= 0
        ) {
            resultado.textContent = "Confira os valores informados.";
            return;
        }

        let saldo = investimentoInicial;

        for (let i = 1; i <= meses; i++) {
            saldo = saldo + (saldo * taxaJuros / 100);
            saldo = saldo + aporteMensal;
        }

        const totalInvestido = investimentoInicial + (aporteMensal * meses);
        const rendimento = saldo - totalInvestido;

        resultado.innerHTML = `
            <h3>Resultado da simulação</h3>
            <p>Saldo final: ${formatarMoeda(saldo)}</p>
            <p>Total investido: ${formatarMoeda(totalInvestido)}</p>
            <p>Rendimento: ${formatarMoeda(rendimento)}</p>
        `;
    });
}

const formDespesas = document.getElementById("formDespesas");

if (formDespesas) {
    const despesas = [];

    const descricaoDespesa = document.getElementById("descricaoDespesa");
    const valorDespesa = document.getElementById("valorDespesa");
    const listaDespesas = document.getElementById("listaDespesas");
    const pessoasDespesas = document.getElementById("pessoasDespesas");
    const resultadoDespesas = document.getElementById("resultadoDespesas");

    function atualizarDespesas() {
        listaDespesas.innerHTML = "";

        despesas.forEach(function(despesa, indice) {
            const item = document.createElement("li");

            const texto = document.createElement("span");
            texto.textContent = `${despesa.descricao}: ${formatarMoeda(despesa.valor)}`;

            const botaoRemover = document.createElement("button");
            botaoRemover.type = "button";
            botaoRemover.textContent = "Remover";

            botaoRemover.addEventListener("click", function() {
                despesas.splice(indice, 1);
                atualizarDespesas();
            });

            item.appendChild(texto);
            item.appendChild(botaoRemover);
            listaDespesas.appendChild(item);
        });

        const totalDespesas = calcularTotalDespesas(despesas);
        const quantidadePessoas = Number(pessoasDespesas.value);

        if (despesas.length === 0) {
            resultadoDespesas.textContent = "Nenhuma despesa cadastrada.";
            return;
        }

        if (!Number.isInteger(quantidadePessoas) || quantidadePessoas <= 0) {
            resultadoDespesas.textContent = "Informe uma quantidade válida de pessoas.";
            return;
        }

        const valorPorPessoa = totalDespesas / quantidadePessoas;

        resultadoDespesas.innerHTML = `
            <h3>Resumo das despesas</h3>
            <p>Total das despesas: ${formatarMoeda(totalDespesas)}</p>
            <p>Quantidade de pessoas: ${quantidadePessoas}</p>
            <p>Valor por pessoa: ${formatarMoeda(valorPorPessoa)}</p>
        `;
    }

    formDespesas.addEventListener("submit", function(event) {
        event.preventDefault();

        const descricao = descricaoDespesa.value.trim();
        const valor = Number(valorDespesa.value);

        if (descricao === "" || !Number.isFinite(valor) || valor <= 0) {
            resultadoDespesas.textContent = "Informe uma descrição e um valor válidos.";
            return;
        }

        despesas.push({
            descricao: descricao,
            valor: valor
        });

        formDespesas.reset();
        atualizarDespesas();
    });

    pessoasDespesas.addEventListener("input", atualizarDespesas);

    atualizarDespesas();
}
