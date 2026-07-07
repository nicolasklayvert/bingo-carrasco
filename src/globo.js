/**
 * Classe Globo - Responsável por sortear números do bingo (1-75)
 * Modelo (Model) da aplicação
 */
export class Globo {
  constructor() {
    this.numeros = Array.from({ length: 75 }, (_, i) => i + 1)
    this.sorteados = []
  }

  /**
   * Sorteia um número aleatório do globo
   * @returns {number|null} O número sorteado ou null se não houver mais números
   */
  sortear() {
    if (this.numeros.length === 0) {
      return null
    }

    const index = Math.floor(Math.random() * this.numeros.length)
    const numerSorteado = this.numeros.splice(index, 1)[0]
    this.sorteados.push(numerSorteado)
    return numerSorteado
  }

  /**
   * Retorna o histórico de números sorteados
   * @returns {number[]} Array com os números sorteados
   */
  obterSorteados() {
    return [...this.sorteados]
  }

  /**
   * Retorna a quantidade de números ainda disponíveis
   * @returns {number} Quantidade de números restantes
   */
  obterRestantes() {
    return this.numeros.length
  }
}
