/**
 * Script de teste para validar importações e estrutura dos módulos
 */
import { Globo } from './src/globo.js'
import { Cartela } from './src/cartela.js'
import { Jogo } from './src/jogo.js'

const assert = (condicao, mensagem) => {
  if (!condicao) {
    throw new Error(mensagem)
  }
}

console.log('✓ Módulos importados com sucesso')

console.log('\n--- Testando Globo ---')
const globo = new Globo()
assert(globo.numeros.length === 20, 'O globo deveria ter 20 números')
const num1 = globo.sortear()
assert(typeof num1 === 'number', 'O sorteio deveria retornar um número')
assert(globo.obterRestantes() === 19, 'O número restante deveria diminuir após o sorteio')

console.log('\n--- Testando Cartela ---')
const cartela = new Cartela('Teste Jogador')
assert(cartela.nome === 'Teste Jogador', 'A cartela deveria preservar o nome do jogador')
assert(cartela.numeros.length === 15, 'A cartela deveria ter 15 números')
cartela.marcar(cartela.numeros[0].numero)
const resultado = cartela.exibir(num1, [num1])
assert(typeof resultado === 'string' && resultado.includes('CARTELA BINGO'), 'A cartela deveria gerar uma representação visual em texto')

console.log('\n--- Testando validações do jogo ---')
const jogo = new Jogo()
const nomeValido = jogo.validarNomeUsuario('Ana Silva')
assert(nomeValido.valido === true && nomeValido.nome === 'Ana Silva', 'O nome válido deveria ser aceito')

const nomeInvalido = jogo.validarNomeUsuario('  ')
assert(nomeInvalido.valido === false, 'Nomes vazios deveriam ser rejeitados')

const comandoContinuar = jogo.interpretarComandoEntrada('')
assert(comandoContinuar === 'continuar', 'Entradas vazias deveriam continuar o jogo')

const comandoSair = jogo.interpretarComandoEntrada('sair')
assert(comandoSair === 'sair', 'O comando sair deveria ser reconhecido')

const botsSelecionados = jogo.selecionarBots()
assert(botsSelecionados.length === 4, 'Deveriam ser selecionados 4 bots para a partida')
assert(botsSelecionados.includes('Prof. Carrasco'), 'Prof. Carrasco deveria estar sempre presente')

jogo.inicializarJogadores('Ana Silva')
const mensagemAdversarios = jogo.montarMensagemAdversarios()
assert(typeof mensagemAdversarios === 'string' && mensagemAdversarios.includes('Seus adversários'), 'A mensagem de adversários deveria ser gerada')
assert(mensagemAdversarios.includes('Prof. Carrasco'), 'A mensagem de adversários deveria incluir Carrasco')

console.log('✓ Todos os testes passaram com sucesso!')
console.log('\nPara iniciar o jogo interativo, execute: node src/jogo.js')
