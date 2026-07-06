// mocks.js — TEMPORÁRIO, deletar na integração

export class Globo {
  sortear() { return Math.floor(Math.random() * 75) + 1 }
}

export class Cartela {
  marcar(numero) {}
  verificarBingo() { return false }
  exibir() { console.log('cartela ok') }
}
