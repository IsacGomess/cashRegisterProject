// preço global variavel;
let price = 0;
//variaveis globais 
const purchaseValue = document.getElementById("purchaseValue");
const totalValueElement = document.getElementById("total-value");
const changeDue = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");

purchaseValue.addEventListener('input',(event)=>{
    price = Number(event.target.value) || 0;     
    updatePrice();
})
//exemplo que como trazer variavel para fora de um escopo com uma function
const updatePrice = () => {
    totalValueElement.textContent = price;
}
// varivael para freecode camp no sentido da passar no exercicio 
const cid = [] 
// dados das cedulas e moedas com os nomes 
let data = [
    ['ONE HUNDRED', 100],
    ['TWENTY', 60],
    ['TEN', 20],
    ['FIVE', 55],
    ['ONE', 90],
    ['QUARTER', 4.25],
    ['DIME', 3.1],
    ['NICKEL', 2.05],
    ['PENNY', 1.01],
];


// Botão principal que executa a função 
purchaseBtn.addEventListener("click",()=>{

    const pago = parseFloat(document.getElementById('cash').value);
    const errorMsg = document.getElementById('status-msg');
    errorMsg.style.display = "none";
    changeDue.textContent = ""; // limpa eventos anteriores.
    if (pago < price) {
        alert("Customer does not have enough money to purchase the item");
        return;
    }
    if(pago === price){
        changeDue.style.display = "block";
        changeDue.textContent = `  No change due - customer paid with exact cash`
        return;
    }
    // calculo do troco _. round arredonda valores ao meio  para mais 
    let totalReturn = Math.round((pago - price)*100);
    
    // Valores das moedas e IDs dos campos de estoque e resultado
    const moedas = [10000, 2000, 1000, 500, 100,25,10,5,1];
    const stockIDs = ['stock-10000', 'stock-2000', 'stock-1000', 'stock-500', 'stock-100', 'stock-25', 'stock-10', 'stock-5', 'stock-1'];
    const resIDs = ['res-10000', 'res-2000', 'res-1000', 'res-500', 'res-100', 'res-25', 'res-10', 'res-5', 'res-1'];

    let distribuicao = [0, 0, 0, 0, 0, 0, 0, 0, 0]; // array usado para armazenar quantas cedulas vai ultilizar de cada moeda;
    let trocoRestante = totalReturn;

    // Tenta calcular o troco baseado no que tem no estoque !
    for (let i = 0; i < moedas.length; i++) {
        let valorMoeda = moedas[i];
        let qtdNoEstoque = parseInt(document.getElementById(stockIDs[i]).value);// ids com values inputs
        
        // Quantas eu precisaria? se abaixo de 1 Math.floor faz ser zero, nesse caso troco tem que ser maior ou igual a moeda 
        let qtdNecessaria = Math.floor(trocoRestante / valorMoeda);
        
        // Quantas eu REALMENTE posso dar? (o menor entre o que preciso e o que tenho)
        let qtdParaDar = Math.min(qtdNecessaria, qtdNoEstoque);
        
        distribuicao[i] = qtdParaDar;
        trocoRestante -= (qtdParaDar * valorMoeda);
    }

    // Se sobrou troco e não tenho mais moedas menores para compor
    if (trocoRestante > 0) {
        errorMsg.innerText = "Status: INSUFFICIENT_FUNDS";
        errorMsg.style.display = "block";
        // Zera os displays de resultado
        resIDs.forEach(id => document.getElementById(id).innerText = "0");
        return;
    }

    // Se deu tudo certo, atualiza o estoque e mostra o resultado
    for (let i = 0; i < moedas.length; i++) {
        // Atualiza Visor de Troco
        document.getElementById(resIDs[i]).innerText = distribuicao[i];
        //changeDue.textContent = `Status: OPEN -> return ${(totalReturn/100).toFixed(2)} `

        // Subtrai do Estoque
        let inputEstoque = document.getElementById(stockIDs[i]);
        let novoEstoque = parseInt(inputEstoque.value) - distribuicao[i];
        inputEstoque.value = novoEstoque;
        
    }
    //funçao que atualiza estoque de array CID
    let resultado = {}
    data.forEach((num,index) => {
        if(distribuicao[index]){
            let valorDistribuicao = distribuicao[index];
            let proporcionalMoeda = valorDistribuicao * moedas[index]
            num[1] = num[1] - (proporcionalMoeda/100);
            resultado[`${num[0]}`] =  proporcionalMoeda/100;
            
        }
        
    })
    changeDue.style.display = "block";
    //aqui trasnformo o OBJ resultado em algo visual
    Object.entries(resultado).forEach(([chave,valor])=>{
        changeDue.textContent += `   ${chave}:   `+"$" +`${valor}  `;
        
    })

    //alocando valores dentro do CID funçao retirada
    
    //
})
