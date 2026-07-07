/**
 * Classe Cartela - Representa a cartela de um jogador no bingo
 * Modelo (Model) da aplicação
 */
export class Cartela {
  constructor(nome) {
    this.nome = nome ?? 'Jogador'
    this.numeros = []

    // Gera 15 números aleatórios únicos entre 1 e 75
    while (this.numeros.length < 15) {
      const numero = Math.floor(Math.random() * 75) + 1

      if (!this.numeros.some(item => item.numero === numero)) {
        this.numeros.push({
          numero,
          marcado: false
        })
      }
    }

    // Ordena os números para exibição
    this.numeros.sort((a, b) => a.numero - b.numero)
  }

  /**
   * Marca um número na cartela se existir
   * @param {number} numero - O número a ser marcado
   * @returns {boolean} true se o número foi marcado, false caso contrário
   */
  marcar(numero) {
    const item = this.numeros.find(n => n.numero === numero)

    if (!item) {
      return false
    }

    item.marcado = true
    return true
  }

  /**
   * Verifica se a cartela completou o bingo (todos os números marcados)
   * @returns {boolean} true se todos os números estão marcados
   */
  verificarBingo() {
    return this.numeros.every(n => n.marcado)
  }

  /**
   * Retorna a representação visual da cartela em formato ASCII
   * Não chama console.clear() - apenas renderiza o design da cartela
   * @param {number} ultimoNumero - O último número sorteado para destaque visual
   * @param {number[]} sorteados - Array com todos os números sorteados até agora
   * @returns {string} A cartela formatada como string
   */
  exibir(ultimoNumero = null, sorteados = []) {
    let resultado = '\n╔══════════════════════════════════════════╗\n'
    resultado += `║  Jogador: ${this.nome.padEnd(27)}║\n`
    resultado += '╠══════════════════════════════════════════╣\n'
    resultado += '║              CARTELA BINGO              ║\n'
    resultado += '╠══════════════════════════════════════════╣\n'

    for (let i = 0; i < this.numeros.length; i += 5) {
      const linha = this.numeros
        .slice(i, i + 5)
        .map(n => {
          const valor = n.numero.toString().padStart(2, '0')
          // Números marcados são exibidos como [XX]
          return n.marcado ? `[${valor}]` : `[ ${valor}]`
        })
        .join(' ')

      resultado += '║ ' + linha.padEnd(40) + '║\n'
    }

    resultado += '╠══════════════════════════════════════════╣\n'

    if (this.verificarBingo()) {
      resultado += '║  🎉 BINGO! CARTELA COMPLETA!          ║\n'
    } else {
      const marcados = this.numeros.filter(n => n.marcado).length
      resultado += `║  Números marcados: ${marcados.toString().padStart(3)}/15         ║\n`
    }

    resultado += '╚══════════════════════════════════════════╝\n'

    return resultado
  }
}
 