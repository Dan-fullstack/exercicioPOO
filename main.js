// Classe de abstração
function Carro(nome, ano, modelo){
    this.nome = nome;
    this.ano = ano;
    this.modelo = modelo;
}
// 

//Herdeira 1
function AcelerarCarro(nome, ano, modelo, aceleracao){
    Carro.call(this, nome, ano, modelo);
    this.aceleracao = aceleracao;
}
//

//Herdeira 2
function DescobrirValor(nome, ano, modelo, aceleracao, valor){
    AcelerarCarro.call(this, nome, ano, modelo, aceleracao);
    const _valor = valor
    this.getValor = function(){
        return _valor
    }
    DescobrirValor.prototype.aceleração = function(){
        console.log(`O carro ${this.nome} pode acelerar a ${this.aceleracao}`)
    }
}




//Instância 1
const HRV = new DescobrirValor('Honda HR-V', 2026, 'Versão 1.5 turbo', '5 m/s', 190)
//Instância 2 
const CIVIC = new DescobrirValor('Honda Civic', 2021, 'Versão G10 2.0', '8 m/s',60)
//Instância 3
const TCORSS = new DescobrirValor('T-Cross', 2025, 'Versão 1.0 TSI', '6 m/s', 180)

console.log(HRV, CIVIC,TCORSS)
console.log(HRV.aceleração(), CIVIC.aceleração(), TCORSS.aceleração())
console.log(HRV.getValor(), CIVIC.getValor(),TCORSS.getValor())
