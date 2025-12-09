import { buscarPrecos } from './api.js';
import { formatarPreco, filtrarMoedas } from './calculos.js';

let moedas = [];

function renderizar(lista) {
    document.getElementById('listaMoedas').innerHTML = lista.map(({ nome, preco }) => `
        <div class="moeda">
            <h3>${nome}</h3>
            <p class="preco">${formatarPreco(preco)}</p>
        </div>
    `).join('');
}

async function atualizar() {
    try {
        const dados = await buscarPrecos();

        moedas = [
            { nome: 'bitcoin', preco: dados.bitcoin.brl },
            { nome: 'ethereum', preco: dados.ethereum.brl },
            { nome: 'cardano', preco: dados.cardano.brl },
            { nome: 'dogecoin', preco: dados.dogecoin.brl },
            { nome: 'litecoin', preco: dados.litecoin.brl }
        ];

        renderizar(moedas);
    } catch (erro) {
        console.error('Erro:', erro);
        alert('Erro ao buscar dados: ' + erro.message);
    }
}

document.getElementById('btnAtualizar').addEventListener('click', atualizar);
document.getElementById('filtro').addEventListener('input', (e) => {
    renderizar(filtrarMoedas(moedas, e.target.value));
});

atualizar();
