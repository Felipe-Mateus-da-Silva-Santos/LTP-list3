export default class Organismo {
    nome: string;
    energia: number;
    vivo: boolean;

    constructor(nome: string, energia: number){
        this.nome = nome
        this.energia = energia
        this.vivo = true
    }
    alimentar(presa?: Organismo): void{
        console.log(`${this.nome} não sabe se alimentar`)
    }
    perderEnergia(){
        this.energia -= 1
        if (this.energia <= 0){
            this.vivo=false
        }
    }
}


export class Planta extends Organismo{
    constructor(nome: string, energia: number){
        super(nome, energia)
    }
    fotossintetar(){
        this.energia += 2
    }
    alimentar(): void {
        console.log(`${this.nome} é planta e não se alimenta`)
    }
}

export class Herbivoro extends Organismo{
    constructor(nome: string, energia: number){
        super(nome, energia)
    }
    alimentar(presa?: Organismo): void {
        if(presa instanceof Planta && presa.vivo){
            this.energia += 3
            presa.vivo=false
            console.log(`${this.nome} comeu a planta ${presa.nome}.`)
        }
    }

}

export class Carnivoro extends Organismo{
    constructor(nome: string, energia: number){
        super(nome, energia)
    }
    alimentar(presa?: Organismo): void {
        if(presa instanceof Herbivoro && presa.vivo){
            this.energia += 5
            presa.vivo=false
            console.log(`${this.nome} comeu o Herbivoro ${presa.nome}.`)
        }
        
    }

}

export class Onivoro extends Organismo{
    constructor(nome: string, energia: number){
        super(nome, energia)
    }
    alimentar(presa?: Organismo): void {
        if(presa instanceof Herbivoro && presa.vivo){
            this.energia += 5
            presa.vivo=false
            console.log(`${this.nome} comeu o Herbivoro ${presa.nome}.`)
        }
        if(presa instanceof Planta && presa.vivo){
            this.energia += 5
            presa.vivo=false
            console.log(`${this.nome} comeu a Planta ${presa.nome}.`)
        }
        
    }

}

