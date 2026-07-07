export class Cartela {
  constructor(nome) {
    this.nome = nome ?? 'Jogador'
    this.numeros = []

    while (this.numeros.length < 15) {
      const numero = Math.floor(Math.random() * 75) + 1

      if (!this.numeros.some(item => item.numero === numero)) {
        this.numeros.push({
          numero,
          marcado: false
        })
      }
    }

    this.numeros.sort((a, b) => a.numero - b.numero)
  }

  marcar(numero) {
    const item = this.numeros.find(n => n.numero === numero)

    if (!item) {
      return false
    }

    item.marcado = true
    return true
  }

  verificarBingo() {
    return this.numeros.every(n => n.marcado)
  }

  exibir() {
    console.log('\n╔══════════════════════════════════════════╗')
    console.log(`║  Jogador: ${this.nome.padEnd(27)}║`)
    console.log('╠══════════════════════════════════════════╣')
    console.log('║              CARTELA BINGO              ║')
    console.log('╠══════════════════════════════════════════╣')

    for (let i = 0; i < this.numeros.length; i += 5) {
      const linha = this.numeros
        .slice(i, i + 5)
        .map(n => {
          const valor = n.numero.toString().padStart(2, '0')
          return n.marcado ? `[ ${valor}]` : `[  ${valor}]`
        })
        .join(' ')

      console.log('║ ' + linha.padEnd(40) + '║')
    }

    console.log('╠══════════════════════════════════════════╣')

    if (this.verificarBingo()) {
      console.log('║  BINGO! VOCÊ COMPLETOU A CARTELA!      ║')
    } else {
      console.log('║ Continue marcando os números sorteados. ║')
    }

    console.log('╚══════════════════════════════════════════╝\n')
  }
}
 