class Personagem {
    #vida;
    #vidaMaxima;
    #mana;
    #energia;
    
    constructor(nome, vida, nivel, mana, energia, experiencia){
        this.nome = nome;
        this.nivel = nivel;
        this.experiencia =  experiencia;

        this.#vida = vida;
        this.#mana = mana;
        this.#energia = energia;
        this.#vidaMaxima = vida
    }

    get vidaPersonagem(){
        return this.#vida;
    };

    get vidaMaxima(){
        return this.#vidaMaxima;
    }

    get manaPersonagem(){
        return this.#mana;
    };

    get energiaPersonagem(){
        return this.#energia;
    };

    get estaVivo(){
        return this.#vida > 0;
    };

    atacar(){
        return "Ataque Básico!"
    };

    defencer(){
        return "Ataque anulado!"
    };

    receberDano(dano){
        if(!this.estaVivo){
            return `${this.nome} está morto!`
        }

        this.#vida = Math.max(0, this.#vida - dano);

        if(this.#vida === 0){
            return `${this.nome} morreu!`;
        }

        return `${this.nome} recebeu ${dano} de dano. Vida: ${this.#vida}/${this.#vidaMaxima}`;
    };

    curar(quantidade){
        if(!this.estaVivo){
            return `${this.nome} está morto!`
        }

        this.#vida = Math.min(this.#vidaMaxima, this.#vida + quantidade);
        return `${this.nome} curou ${quantidade} pontos. Vida: ${this.#vida}/${this.#vidaMaxima}`;
    };

    subirNivel(_experiencia){
        if(this.experiencia >= 100){
            this.nivel++;
            experiencia = 0;
            return;
        }
    }
};

class Guerreiro extends Personagem {
    constructor(nome){
        super(nome, 150, 1, 0, 100, 0);
        this.forca = 20;
        this.armadura = 10;
    }

    atacar(){
        const dano = this.forca + Math.floor(Math.random() * 10);
        return {
            tipo: "Ataque fisico",
            dano: dano,
            mensagem: `${this.nome} ataca com espada causando ${dano} de dano!`
        }
    }

    berserk(){
        const danoBerserk = this.forca * 2.5;
        return {
            tipo: "Ataque Fisico!",
            dano: danoBerserk,
            mensagem: `${this.nome} usou seu golpe ESPECIAL causando ${danoBerserk} de dano!`
        }
    }
};

class Mago extends Personagem {
    #mana;
    #vida;

    constructor(nome){
        super(nome, 80, 1, 100, 100, 0)
        this.inteligencia = 25;
    }

    get vida(){
        return this.#vida;
    }
    atacar(){
        if(this.#mana < 10){
            return{
                tipo: "Sem mana!",
                dano: 5,
                mensagem: `${this.nome} não tem mana suficiente!`
            }
        }

        this.#mana -= 50;
        const danoMagico = this.inteligencia + Math.floor(Math.random() * 15);

        return {
            tipo: "Bola de fogo",
            dano: danoMagico,
            mensagem: `${this.nome} lança Bola de Fogo causando ${danoMagico} de dano! (Mana: ${this.manaPersonagem})`
        }
    }

    explosaoArcana(){
        if(this.#mana < 50){
            return {
                tipo: "Sem mana!",
                dano: 0,
                mensagem: `${this.nome} não tem mana suficiente para Explosão Arcana!`
            }
        }

        this.#mana -= 50;
        const danoArcana = this.inteligencia * 3;
        return {
            tipo: "Explosão Arcana",
            dano: danoArcana,
            mensagem:  `${this.nome} usa Explosão Arcana causando ${danoArcana} de dano! (Mana: ${this.manaPersonagem})`
        }
    }
}

class Arqueiro extends Personagem {
    constructor(nome) {
        super(nome, 100, 1, 0, 100, 0)
        this.destreza = 22;
        this.flechas = 20;
    }
    
    atacar(){
        if(this.flechas <= 0){
            return {
                tipo: "Sem flechas!",
                dano: 3,
                mensagem: `${this.nome} não tem flechas!`
            };
        }

        this.flechas--;
        const critico = Math.random() < 0.3;
        const danoArqueiro = critico ? this.destreza * 2 : this.destreza;
        const tipo = critico ? "Tiro Critico" : "Tiro Normal";

        return {
            tipo: tipo,
            dano: danoArqueiro,
            mensagem: `${this.nome} atira uma flecha ${critico ? "" : ""} caunsando ${danoArqueiro} de dano! (flechas: ${this.flechas})`
        };
    }

    recarregar(){
        this.flechas = 20;
        return `${this.nome} recarregou suas flechas!`;
    }
}


console.log("=== BATALHA RPG ===\n");

const guerreiro = new Guerreiro("Thorin");
const mago = new Mago("Gandalf");
const arqueiro = new Arqueiro("Legolas");

console.log(`${guerreiro.nome} - Vida: ${guerreiro.vidaPersonagem}/${guerreiro.vidaMaxima}`);
console.log(`${mago.nome} - Vida: ${mago.vidaPersonagem}/${mago.vidaMaxima} - Mana: ${mago.manaPersonagem}`);
console.log(`${arqueiro.nome} - Vida: ${arqueiro.vidaPersonagem}/${arqueiro.vidaMaxima}\n`);

const ataqueGuerreiro = guerreiro.atacar();
console.log(ataqueGuerreiro.mensagem);

const ataqueMago = mago.atacar();
console.log(ataqueMago.mensagem)

const ataqueArqueiro = arqueiro.atacar();
console.log(ataqueArqueiro.mensagem);

console.log("\n=== HABILIDADES ESPECIAIS ===\n");

console.log(guerreiro.berserk().mensagem);
console.log(mago.explosaoArcana().mensagem);
console.log(mago.curar(40));