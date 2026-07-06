import { Globo, Cartela } from '../mocks/mocks.js'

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
    let vencedor = null

    while (!vencedor) {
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
          vencedor = cartela
          break
        }
      }
    }

    console.log(`Bingo! Vencedor: ${vencedor.nome}`)
  }
}

new Jogo().iniciar()
