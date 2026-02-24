import {
  gerarIdProduto,
  gerarIdCarrinho,
  gerarIdCliente 
} from "./generatorID.js"


const estoqueLoja = [
  { id: `PROD-550e8400-e29b-41d4-a716-446655440000`, nome: "Notebook Gamer", categoria: "Eletrônicos", preco: 5999.90, quantidade: 8, ativo: true, descricao: "Notebook de alto desempenho, ideal para jogos e aplicações pesadas, com placa de vídeo dedicada." },
  { id: `PROD-550e8400-e29b-41d4-a716-446655440001`, nome: "Smartphone 5G", categoria: "Eletrônicos", preco: 3299.00, quantidade: 15, ativo: true, descricao: "Smartphone moderno com conectividade 5G, câmera de alta resolução e excelente desempenho." },
  { id: `PROD-550e8400-e29b-41d4-a716-446655440002`, nome: "Camiseta Básica", categoria: "Vestuário", preco: 59.90, quantidade: 50, tamanho: ["P", "M", "G", "GG"], ativo: true, descricao: "Camiseta básica confeccionada em algodão, confortável para uso diário." },
  { id: `PROD-550e8400-e29b-41d4-a716-446655440003`, nome: "Tênis Esportivo", categoria: "Calçados", preco: 399.90, quantidade: 20, tamanho: [38, 39, 40, 41, 42], ativo: true, descricao: "Tênis esportivo leve e resistente, ideal para atividades físicas e caminhadas." },
  { id: `PROD-550e8400-e29b-41d4-a716-446655440004`, nome: "Cafeteira Elétrica", categoria: "Eletrodomésticos", preco: 249.90, quantidade: 12, ativo: true, descricao: "Cafeteira elétrica prática, ideal para preparar café fresco de forma rápida." },
  { id: `PROD-550e8400-e29b-41d4-a716-446655440005`, nome: "Livro: JavaScript Moderno", categoria: "Livros", preco: 89.90, quantidade: 30, ativo: true, descricao: "Livro voltado para desenvolvedores que desejam aprender JavaScript moderno e boas práticas." },
  { id: `PROD-550e8400-e29b-41d4-a716-446655440006`, nome: "Fone de Ouvido Bluetooth", categoria: "Acessórios", preco: 199.90, quantidade: 25, ativo: false, descricao: "Fone de ouvido sem fio com conexão Bluetooth, som de qualidade e bateria de longa duração." }
];
    class Produto {
        #preco
        #estoque

        constructor(nome, descricao, id, preco){
            this.nome = nome;
            this.descricao = descricao;
            this.id = id || gerarIdProduto()

            this.#preco = preco;
            this.#estoque = estoqueLoja;
        }

        get preco(){ return this.#preco; };

        get estoque(){ return this.#estoque;};

        set preco(novoPreco){
            if(novoPreco < 0) { throw new Error("Preço não pode ser negativo!"); };
            if(novoPreco > 1000000){ throw new Error("Preço muito alto!") };

            this.#preco = novoPreco;
        };

        set estoque(novoItem){
            const {id, quantidade} = novoItem;

            if(quantidade < 0){
                throw new Error("Quantidade não pode ser negativa!");
            };

            const searchItem = this.#estoque.find(item => item.id === id);

            if(!searchItem){
                throw new Error("Produto não existe!")
            };

            searchItem.quantidade = quantidade;

            if(quantidade === 0){
                searchItem.ativo = false 
            }
            else if(!searchItem.ativo){
            searchItem.ativo = true

            };
        };

        retirarDoEstoque(id, quantidade){
            const searchItem = this.#estoque.find(item => item.id === id);
            
            if(!searchItem){
               return { erro: true, mensagem: "Produto não existe" };};

            if(searchItem.quantidade < quantidade){
                throw new Error(`Temos apenas ${quantidade} em estoque!`)};

            searchItem.quantidade -= quantidade;
            return { sucesso: true, quantidadeRestante: searchItem.quantidade };
        };

        adicionarAoEstoque(id, quantidade){
            const searchItem = this.#estoque.find(item => item.id === id);
            
            if(!searchItem){
               return { erro: true, mensagem: "Produto não existe" };
            }

            searchItem.quantidade += quantidade;
            return { sucesso: true, quantidadeAtualizada: searchItem.quantidade };
        };

        static criarComDesconto(nome, categoria, preco, desconto, quantidade){
            
            if(desconto < 0 || desconto > 100) throw new Error ("Desconto inválido!");
            
            const descontoFormatado = desconto / 100;
            const precoComDesconto = preco - (preco * descontoFormatado);
            
           
            const novoProduto = {
                id: gerarIdProduto(),
                nome,
                categoria,
                preco: precoComDesconto,
                quantidade,
                ativo: true
            };
            estoqueLoja.push(novoProduto);
            return novoProduto;
        };
    };

    class ProdutoFisico extends Produto {
        #custoDeFrete

        constructor(nome, categoria, preco, quantidade, descricao, peso, id, tipo = "Produto fisico"){
            super(nome, descricao, id, preco)
            
            this.categoria = categoria
            this.quantidade = quantidade
            this.peso = peso
            this.tipo = tipo
            
        }

        get precoComFrete(){
            let valorFrete = 0;

            switch (true) {
                case (this.peso <= 1):
                    valorFrete = 25;
                    break;
                case (this.peso <= 5):
                    valorFrete = 40;
                    break;
                case (this.peso <= 10):
                    valorFrete = 60;
                    break;
                case (this.peso <= 20):
                    valorFrete = 90;
                    break;                
                default:
                     return "Peso acima do limite permitido";
            }
            return this.preco + valorFrete;
        };

        static simularFrete(peso){
            let custoDeFrete = 0;

            switch (true) {
                case (peso <= 1):
                    custoDeFrete = 25;
                    break;
                case (peso <= 5):
                    custoDeFrete = 40;
                    break;
                case (peso <= 10):
                    custoDeFrete = 60;
                    break;
                case (peso <= 20):
                    custoDeFrete = 90;
                    break;                
                default:
                     return "Peso acima do limite permitido";
            }
            return custoDeFrete;
        };
    };

//     const livro = new ProdutoFisico(
//     "Clean Code",                    // nome
//     "Livros",                        // categoria
//     89.90,                           // preco
//     15,                              // quantidade
//     "Livro sobre código limpo",      // descricao
//     0.8                              // peso (kg)
// );

//     console.log("\n=== INFORMAÇÕES DOS PRODUTOS ===");
//     console.log(`Produto: ${livro.nome}`);
//     console.log(`Categoria: ${livro.categoria}`);
//     console.log(`Preço: R$ ${livro.getPreco.toFixed(2)}`);
//     console.log(`Peso: ${livro.peso}kg`);
//     console.log(`Quantidade em estoque: ${livro.quantidade}`);
//     console.log(`Descrição: ${livro.descricao}`);


//     // ============================================
//     // USANDO O GETTER precoComFrete
//     // ============================================

//     console.log("\n=== PREÇOS COM FRETE ===");

//     console.log(`\n${livro.nome}:`);
//     console.log(`  Preço: R$ ${livro.getPreco.toFixed(2)}`);
//     console.log(`  Peso: ${livro.peso}kg`);
//     console.log(`  Preço com frete: R$ ${livro.precoComFrete.toFixed(2)}`);

class ProdutoDigital extends Produto{
    #chaveDeAtivacao
    
    constructor(nome, categoria, preco, quantidade, descricao, tamanhoMB, id, chaveDeAtivacao, tipo = "Produto Digital"){
        super(nome, descricao, id, preco)

        this.categoria = categoria
        this.quantidade = quantidade
        this.tamanhoMB = tamanhoMB
        this.tipo = tipo

        this.#chaveDeAtivacao = chaveDeAtivacao
    }

    get chaveDeAtivacao(){
        return this.#chaveDeAtivacao
    };

    #validarChave(chave){
        if(chave !== this.#chaveDeAtivacao){
            return false
        }else{
            return true;
        };
    };

    ativar(chave){
        if(this.#validarChave(chave) === true){
            return `Sucesso! Sua chave de ativação é está: ${chave}`
        }else{
            throw new Error(`A Chave de ativação ${chave} é invalida!`)
        }
    };
}

    // const photoshop = new ProdutoDigital(
    //     "Adobe Photoshop 2024",           // nome
    //     "Software",                       // categoria
    //     299.90,                           // preco
    //     50,                               // quantidade
    //     "Editor de imagens profissional", // descricao
    //     2500,                             // tamanhoMB
    //     undefined,                        // id (será gerado automaticamente)
    //     "PS2024-XKJF-9821-LLMP"          // chaveDeAtivacao
    // );

    // console.log("=== INFORMAÇÕES DO PRODUTO ===");
    // console.log(`Produto: ${photoshop.nome}`);
    // console.log(`Categoria: ${photoshop.categoria}`);
    // console.log(`Preço: R$ ${photoshop.getPreco.toFixed(2)}`);
    // console.log(`Tamanho: ${photoshop.tamanhoMB}MB (${(photoshop.tamanhoMB / 1024).toFixed(2)}GB)`);
    // console.log(`Quantidade disponível: ${photoshop.quantidade}`);
    // console.log(`Descrição: ${photoshop.descricao}`);


class ProdutoAssinatura extends Produto{
    #dataDeVencimento
    #dataAnterior

    constructor(nome, categoria, preco, descricao, duracao, id, dataDeVencimento, ativo, tipo){
        super(nome, descricao, id, preco)
        
        this.categoria = categoria
        this.duracao = duracao
        this.ativo = ativo;
        this.tipo = "Produto de Assinatura"

        this.#dataDeVencimento = dataDeVencimento
        this.#dataAnterior = null
    }

    get dataDeVencimento(){
        return this.#dataDeVencimento
    };

    get dataAnterior(){
        return this.#dataAnterior
    };

    get estaAtivo(){
        const dataAtual = new Date()
        const dataDeCancelamento = this.#dataDeVencimento.getTime()

            if(dataAtual.getTime() > dataDeCancelamento){
                console.log(`Sua assinatura foi cancelada no dia: ${dataDeCancelamento}`)
                return this.ativo = false;
            } else {
                return this.ativo = true;
            }
    };

    get diasRestantes(){
        const dataAtual = new Date()
        const dataDeCancelamento = new Date(this.#dataDeVencimento)

        dataAtual.setHours(0, 0, 0, 0)
        dataDeCancelamento.setHours(0, 0, 0, 0)

        const diferenca = dataDeCancelamento - dataAtual;
        return Math.round(diferenca / (1000 * 60 * 60 * 24))
    };

    renovar(meses){
        this.#dataAnterior = new Date(this.#dataDeVencimento);
        this.#dataDeVencimento.setMonth(
            this.#dataDeVencimento.getMonth() + meses
    );
        return this.#dataDeVencimento;
    };
};

class CarrinhoDeCompras {
    #itensCarrinho
    #clienteID
    #estoque

    constructor(clienteID, itensCarrinho = []){
        this.#itensCarrinho = itensCarrinho
        this.#clienteID = clienteID
        this.#estoque = estoqueLoja
    }

    get quantidadeDeItens(){
        const carrinho = this.#itensCarrinho
        const ids = carrinho.map(item => item.id)
        const unicos = new Set(ids)
            return unicos.size
    };

    get clienteID(){
        return this.#clienteID
    };


    verificarEstoque(produto, quantidade){
        const itemEstoque = this.#estoque.find(p => p.nome === produto)

        if (!itemEstoque) {
            console.log("Produto não encontrado!")
            return false
        };

        if (itemEstoque.quantidade >= quantidade) {
            console.log(`Estoque suficiente do produto, ${itemEstoque.nome}`)
            return true
        } else {
            console.log(`Estoque insuficiente do produto, ${itemEstoque.nome}`)
            return false
        };
    };

    adicionarProdutoAoCarrinhoDeCompras(produto, quantidadeSolicitada){
        if(!this.verificarEstoque(produto, quantidadeSolicitada)){
            return
        };

        const dadosProdutos = this.#estoque.find(p => p.nome === produto)
        const itemExisteNoCarrinho = this.#itensCarrinho.find(item => 
            item.nome === produto)

        if(itemExisteNoCarrinho != undefined){
            itemExisteNoCarrinho.quantidade += quantidadeSolicitada
        } else {
            this.#itensCarrinho.push({
                nome: produto,
                quantidade: quantidadeSolicitada,
                preco: dadosProdutos.preco,
                precoComDesconto: dadosProdutos.preco,
                id: dadosProdutos.id
            })
        };
    };

    removerProduto(NomeProduto){
        const carrinho = this.#itensCarrinho
        const item = carrinho.findIndex(item => item.nome === NomeProduto)
        
        if(item === -1){
            throw new Error("Produto não encontrado!")
        };
        carrinho.splice(item, 1)
    };

    obterTotal() {
    let total = 0;

    this.#itensCarrinho.forEach(item => {
        const precoParaCalculo = item.precoComDesconto || item.preco || 0;
        total += precoParaCalculo * item.quantidade;
    });

    // console.log(`Valor total do Carrinho R$: ${total.toFixed(2)}`);;
        return total; 
    }

    obterItens(){
        const carrinho = this.#itensCarrinho
        return carrinho.map(item => ({ ...item }))
    };

    esvaziar(){
        const carrinho = this.#itensCarrinho
        carrinho.length = 0;
    };

    aplicarDesconto(NomeProduto, CodigoDeDesconto){
        const DESCONTOS = {
        DESC10: 0.10,
        DESC20: 0.20,
        NATAL5: 0.05
        };
        
        const item = this.#itensCarrinho.find(p => p.nome === NomeProduto)

        if(!item){
            console.log("Produto não está no carrinho!")
            return
        };

        if(!this.verificarEstoque(NomeProduto, item.quantidade)){
            return
        };

        const desconto = DESCONTOS[CodigoDeDesconto];
        if(!desconto) {
            console.log("Código de desconto inválido")
            return
        };
        
        const precoOriginal = item.preco || 0;
        const precoComDesconto = precoOriginal - (precoOriginal * desconto)

        console.log(`Desconto aplicado! Novo preço de ${NomeProduto}: R$ ${precoComDesconto.toFixed(2)}`)
        return item.precoComDesconto = Number(precoComDesconto.toFixed(2))
    };
};

class Cliente {
    #email
    #cpf
    #telefone
    #endereco
    #historico_carrinhos
    #contador
    static #totalClientesCadastrados = 0;

    constructor(nome, email, telefone, cpf, endereco, id, historico_carrinhos = []){
        this.nome = nome
        this.id = id || gerarIdCliente()
        
        this.#email = email
        this.#cpf = cpf
        this.#telefone = telefone
        this.#endereco = endereco
        
        this.#historico_carrinhos = historico_carrinhos
        this.#contador = 0;
        Cliente.#totalClientesCadastrados++
    }
    
    get email(){
        return this.#email;
    };

    get cpf(){
        return this.#cpf;
    };

    get telefone(){
        return this.#telefone;
    };

    get endereco(){
        return this.#endereco;
    };

    get historicoDosCarrinhos(){
        return this.#historico_carrinhos;
    }

    set verificarEmail(email){
         if(email.includes("@")){
            this.#email = email;
        }else {
            throw new Error("Email inválido");
        }
    };

    static validarCPF(cpf){
        if(cpf.length === 11){
            console.log("CPF Válido")
            return true;
        }else{
            console.log("CPF Inválido")
            return false;
        }
    };

    criarCarrinho(){
            return {
                id: gerarIdCarrinho(),
                itens: [],
                data: new Date().toLocaleString('pt-BR')
            }
        };

    finalizarCompra(carrinhoID){
         if(!carrinhoID){
            throw new Error("Nenhum carrinho ativo");
        };

        if (carrinhoID.itens.length === 0) {
            console.log("Carrinho vazio");
        };

        this.historicoDosCarrinhos.push(carrinhoID)
        return this.criarCarrinho()
    };

    obterHistoricoCompras(){
        return this.historicoDosCarrinhos
    };

    totalGastoHistorico(){
        const carrinho = this.#historico_carrinhos;

         return carrinho.reduce((total, carrinho) => {
            const subtotal = carrinho.itens.reduce(
                (sum, item) => sum + (item.preco * item.quantidade),
                0
            );
                return total + subtotal;
        }, 0);
    };

    static totalClienteCadastrados(){
        return Cliente.#totalClientesCadastrados;
    };
};

class Loja {
    #catalogo
    #clientes

    constructor(catalogo = [], clientes = []){
        this.#catalogo = catalogo
        this.#clientes = clientes
    }  

    get getClientes(){
        return this.#clientes.map(cliente => ({...cliente}));
    };

    get getCatalogo(){
        return this.#catalogo.map(produto => ({...produto}));
    };

    adicionarProdutoAoCatalogo(produto){
        this.#catalogo.push(produto);
    };

    buscarProdutoPorID(id){
        return this.#catalogo.find(item => item.id === id);
    };

    listarProdutos(tipo){
        return this.#catalogo.filter(item => item.tipo === tipo)
    };

    obterCliente(id){
        return this.#clientes.find(cli => cli.id === id);
    };

    static validarCPF(cpf){
        cpf = cpf.toString().replace(/\D/g, '').padStart(11, '0');

        if (cpf.length !== 11) return false;
        if (/^(\d)\1+$/.test(cpf)) return false;

        let soma = 0;
            for (let i = 0; i < 9; i++) {
                soma += cpf[i] * (10 - i);
            }

        let dig1 = (soma * 10) % 11;
        dig1 = dig1 === 10 ? 0 : dig1;

        if (dig1 !== Number(cpf[9])) return false;

        soma = 0;
            for (let i = 0; i < 10; i++) {
                soma += cpf[i] * (11 - i);
            };

        let dig2 = (soma * 10) % 11;
        dig2 = dig2 === 10 ? 0 : dig2;

        return dig2 === Number(cpf[10]);
    };

     static validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    registrarCliente(cliente){

         if (!cliente || !cliente.cpf|| !cliente.email) {
            console.log("Cliente inválido ou dados faltando");
            return;
        };

        if(!Loja.validarCPF(cliente.cpf)){
            console.log(`Erro ao registrar ${cliente.nome}: CPF Inválido!`)
            return
        };

        if(!Loja.validarEmail(cliente.email)){
            console.log(`Erro ao registrar ${cliente.nome}: Email Inválido!`)
            return
        };
        
        if(this.obterCliente(cliente.id)){
             console.log(`Erro: ID ${cliente.id} já cadastrado.`)
             return
        };

        this.#clientes.push({nome: cliente.nome,
             id: cliente.id,
            cpf: cliente.cpf, 
            email: cliente.email})

        console.log(`Cliente ${cliente.nome} registrado com sucesso!`)
    };

    gerarRelatorio() {
    if (!this.#catalogo.length || this.#catalogo.length === 0) {
        return {
            totalProdutos: 0,
            valorTotal: 0,
            clientesCadastrados: this.#clientes?.length || 0,
            maisCaro: null,
            maisBarato: null,
            mensagem: "Catálogo vazio"
        };
    }

    const valorTotal = this.#catalogo.reduce((total, item) => {
        return total + (item.preco * item.quantidade);
    }, 0);

    const maisCaro = this.#catalogo.reduce((max, produto) => {
        return produto.preco > max.preco ? produto : max;
    }, this.#catalogo[0]);

    const maisBarato = this.#catalogo.reduce((min, produto) => {
        return produto.preco < min.preco ? produto : min;
    }, this.#catalogo[0]);

    return {
        totalProdutos: this.#catalogo.length,
        valorTotal: valorTotal.toFixed(2),
        clientesCadastrados: this.#clientes.length,
        maisCaro: { nome: maisCaro.nome, preco: maisCaro.preco },
        maisBarato: { nome: maisBarato.nome, preco: maisBarato.preco }
        };
    }
}
    const livro = new ProdutoFisico(
        "Livro: JavaScript Moderno",
        "Livros",
        89.90,
        30,
        "Livro voltado para desenvolvedores que desejam aprender JavaScript moderno e boas práticas.",
        0.6
    );

    const notebook = new ProdutoFisico(
        "Notebook Gamer",
        "Eletrônicos",
        5999.90,
        8,
        "Notebook de alto desempenho, ideal para jogos e aplicações pesadas, com placa de vídeo dedicada.",
        2.5
    );

    const fone = new ProdutoFisico(
        "Fone de Ouvido Bluetooth",
        "Acessórios",
        199.90,
        25,
        "Fone de ouvido sem fio com conexão Bluetooth, som de qualidade e bateria de longa duração.",
        0.3
    );


// Adicionar à loja
const loja1 = new Loja()
loja1.adicionarProdutoAoCatalogo(livro);
loja1.adicionarProdutoAoCatalogo(notebook);
loja1.adicionarProdutoAoCatalogo(fone);

// Criar cliente
const cliente = new Cliente("João Silva", "example@gmail.com", "71 98814-5511", "122.654.464-65", "Rua beija flor" ); // OBS: O CPF é inválido, o sistema de registro de cliente da loja irá validar e rejeitar o cadastro.
loja1.registrarCliente(cliente);


// Criar carrinho e comprar
const carrinhoID = cliente.criarCarrinho()
const carrinhoDeCompras = new CarrinhoDeCompras(cliente.id)

carrinhoDeCompras.adicionarProdutoAoCarrinhoDeCompras(livro.nome, 4)
carrinhoDeCompras.adicionarProdutoAoCarrinhoDeCompras(notebook.nome, 5)
carrinhoDeCompras.aplicarDesconto(livro.nome, "DESC10");
console.table(carrinhoDeCompras.obterItens())

console.log(carrinhoDeCompras.obterTotal()); // Com frete e desconto
cliente.finalizarCompra(carrinhoID); 

// Gerar relatório
// console.table(loja1.getCatalogo)
console.log(loja1.gerarRelatorio());
