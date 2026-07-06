// TEMPORÁRIO, deletar na integração

export class Globo {
  constructor() {
    this.numeros = Array.from({ length: 75 }, (_, i) => i + 1)
  }
  sortear() {
    if (this.numeros.length === 0) return null
    const index = Math.floor(Math.random() * this.numeros.length)
    return this.numeros.splice(index, 1)[0]
  }
}

export class Cartela {
  constructor(nome) {
    this.nome = nome
  }
  marcar(numero) {}
  verificarBingo() { return false }
  exibir() { console.log(`Cartela de ${this.nome} ok`) }
}
