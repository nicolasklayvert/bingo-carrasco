import { Globo } from './globo.js'
import { Cartela } from './cartela.js'

class Jogo {
  constructor() {
    this.globo = new Globo()
    this.cartelas = [
      new Cartela('João'),
      new Cartela('Maria'),
      new Cartela('Pedro')
    ]
  }

  iniciar() {
    while (true) {
      const numero = this.globo.sortear()

      if (numero === null) {
        console.log('Todos os números foram sorteados. Ninguém ganhou.')
        return
      }

      console.log(`Número sorteado: ${numero}`)

      for (const cartela of this.cartelas) {
        cartela.marcar(numero)
        cartela.exibir()

        if (cartela.verificarBingo()) {
          console.log(`Bingo! Vencedor: ${cartela.nome}`)
          return
        }
      }
    }
  }
}

new Jogo().iniciar()
