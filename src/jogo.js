import { Globo } from './globo.js'

import { Cartela } from './cartela.js'

import readline from 'readline'
 
/**

* Classe Jogo - Controlador (Controller) da aplicação

* Orquestra o fluxo do jogo de bingo com múltiplos jogadores

*/

export class Jogo {

  constructor() {

    this.globo = new Globo()

    this.cartelas = []

    this.nomeUsuario = ''

    this.rodada = 0

    this.ultimoNumeroSorteado = null

    this.jogoAtivo = true

    this.botsSelecionados = []

    this.mensagemRodada = ''
 
    this.mensagensAcertou = [

  '🎉 Boa! Você marcou um número!',

  '😎 Aí sim! O Carrasco aprovou essa.',

  '👏 Excelente! Continue assim.',

  '🍀 A sorte finalmente sorriu para você.',

  '🔥 Mais um marcado! O BINGO está chegando.',

  '🎯 Acertou em cheio! Continue focado.'

  ]
 
  this.mensagensErrou = [

  '😂 O Prof. Carrasco riu dessa... não marcou nenhum!',

  '😅 Calma! A próxima bola pode ser a sua.',

  '🤡 Seu número resolveu tirar férias.',

  '🙃 Hoje não foi dessa vez... mas o jogo continua!',

  '☕ Aproveita esse tempo para respirar. A próxima bola já vem!',

  '😎 Nem toda rodada é de vitória. Bora para a próxima!'

  ]
 
    this.rl = readline.createInterface({

      input: process.stdin,

      output: process.stdout

    })

  }
 
  validarNomeUsuario(nome) {

    const nomeLimpo = (nome ?? '').trim()
 
    if (!nomeLimpo) {

      return { valido: false, motivo: 'O nome não pode ficar vazio.' }

    }
 
    if (nomeLimpo.length < 2) {

      return { valido: false, motivo: 'O nome precisa ter pelo menos 2 caracteres.' }

    }
 
    if (nomeLimpo.length > 30) {

      return { valido: false, motivo: 'O nome é muito longo. Use até 30 caracteres.' }

    }
 
    return { valido: true, nome: nomeLimpo }

  }
 
  interpretarComandoEntrada(entrada) {

    const valor = (entrada ?? '').trim().toLowerCase()
 
    if (!valor) {

      return 'continuar'

    }
 
    if (valor === 'sair' || valor === 'q' || valor === 'quit') {

      return 'sair'

    }
 
    return 'continuar'

  }
 
  aguardarEnter() {

    return new Promise((resolve) => {

      this.rl.question('Pressione ENTER para sortear o próximo número. Digite "sair" para encerrar... ', (entrada) => {

        const comando = this.interpretarComandoEntrada(entrada)
 
        if (comando === 'sair') {

          this.jogoAtivo = false

          this.rl.close()

          console.log('\nJogo encerrado pelo usuário. Até a próxima!')

          process.exit(0)

        }
 
        resolve()

      })

    })

  }
 
  solicitarNomeUsuario() {

    return new Promise((resolve) => {

      this.rl.question(

        '\n╔════════════════════════════════════╗\n' +

        '║    BEM-VINDO AO BINGO CARRASCO!    ║\n' +

        '╚════════════════════════════════════╝\n' +

        '\nDigite seu nome: ',

        (nome) => {

          const resultado = this.validarNomeUsuario(nome)
 
          if (!resultado.valido) {

            console.log(`\n⚠️ ${resultado.motivo}`)

            resolve(this.solicitarNomeUsuario())

            return

          }
 
          resolve(resultado.nome)

        }

      )

    })

  }
 
  selecionarBots() {

    const listaBase = [

      'Alexandre de Moraes',

      'Lula',

      'Bolsonaro',

      'Manoel Gomes',

      'Elon Musk',

      'Donald Trump',

      'Kim Kardashian',

      'Kanye West',

      'Cristiano Ronaldo',

      'Neymar'

    ]
 
    const nomesAleatorios = [...listaBase]

    const botsSelecionados = ['Prof. Carrasco']
 
    while (botsSelecionados.length < 4) {

      const indice = Math.floor(Math.random() * nomesAleatorios.length)

      const nome = nomesAleatorios.splice(indice, 1)[0]
 
      if (nome && !botsSelecionados.includes(nome)) {

        botsSelecionados.push(nome)

      }
 
      if (nomesAleatorios.length === 0) {

        break

      }

    }
 
    return botsSelecionados

  }
 
  inicializarJogadores(nomeUsuario) {

    this.nomeUsuario = nomeUsuario

    const nomesBots = this.selecionarBots()

    this.botsSelecionados = nomesBots
 
    this.cartelas = [new Cartela(nomeUsuario)]

    nomesBots.forEach(nome => {

      this.cartelas.push(new Cartela(nome))

    })

  }
 
  marcarNumeroEmTodas(numero) {

  let usuarioMarcou = false;
 
  this.cartelas.forEach((cartela, indice) => {

    const marcou = cartela.marcar(numero);
 
    if (indice === 0) {

      usuarioMarcou = marcou;

    }

  });
 
  return usuarioMarcou;

}
 
  verificarVencedores() {

    return this.cartelas.filter(cartela => cartela.verificarBingo())

  }
 
  limparTela() {

    console.clear()

  }
 
  quebrarTexto(texto, largura) {

  const linhas = [];

  const palavras = texto.split(' ');

  let linhaAtual = '';
 
  for (const palavra of palavras) {

    const teste = linhaAtual

      ? `${linhaAtual} ${palavra}`

      : palavra;
 
    if (teste.length <= largura) {

      linhaAtual = teste;

    } else {

      linhas.push(linhaAtual);

      linhaAtual = palavra;

    }

  }
 
  if (linhaAtual) {

    linhas.push(linhaAtual);

  }
 
  return linhas;

}
 
  montarMensagemAdversarios() {

    const nomes = this.botsSelecionados.length > 0 ? this.botsSelecionados : this.cartelas.slice(1).map(cartela => cartela.nome)

    const linha1 = `Seus adversários: ${nomes.slice(0, 2).join(', ')}`

    const linha2 = nomes.length > 2 ? `e ${nomes.slice(2).join(', ')}` : ''
 
    return `\n🎭 ${linha1}${linha2 ? `\n🎭 ${linha2}` : ''}\n`

  }
 
  exibirInfoRodada() {

    console.log('\n🎲╔════════════════════════════════════════════════════════════╗')

    console.log(`🎲║ RODADA ${this.rodada.toString().padStart(2)} | Números sorteados: ${this.globo.obterSorteados().length.toString().padStart(2)}/20     ║`)

    console.log('🎲╚════════════════════════════════════════════════════════════╝\n')
 
    if (this.ultimoNumeroSorteado !== null) {

      console.log(`🎯  Último número sorteado: ${this.ultimoNumeroSorteado}`)

      console.log(`📊  Histórico: ${this.globo.obterSorteados().join(', ')}`)

      console.log('')

      if (this.mensagemRodada) {

        console.log('╔════════════════════════════════════════════════════════════╗')

        console.log(`║ ${this.mensagemRodada.padEnd(58)}║`)

        console.log('╚════════════════════════════════════════════════════════════╝\n')

      }

    }

  }
 
  exibirCartelaUsuario() {

    const cartelaUsuario = this.cartelas[0]

    console.log(cartelaUsuario.exibir(this.ultimoNumeroSorteado, this.globo.obterSorteados()))

  }
 
  anunciarVencedores(vencedores) {

    this.limparTela()

    console.log('\n╔════════════════════════════════════════════════════════════╗')
 
    if (vencedores.length === 1) {

      console.log('║                    🎉 BINGO! 🎉                          ║')

      console.log('╠════════════════════════════════════════════════════════════╣')

      console.log(`║  Vencedor: ${vencedores[0].nome.padEnd(45)}║`)

    } else {

      console.log('║                  🤝 EMPATE! BINGO! 🤝                     ║')

      console.log('╠════════════════════════════════════════════════════════════╣')

      console.log('║  Vencedores:                                               ║')

      vencedores.forEach(v => {

        console.log(`║  • ${v.nome.padEnd(52)}║`)

      })

    }
 
    console.log('╠════════════════════════════════════════════════════════════╣')

    console.log(`║  Total de rodadas: ${this.rodada.toString().padStart(3)}                                  ║`)

    console.log('╠════════════════════════════════════════════════════════════╣')

    console.log('║  Números sorteados:                                        ║')

    const sorteados = this.globo.obterSorteados()
    const numerosFormatados = sorteados.map(n => n.toString().padStart(2, '0')).join(', ')
    
    const linhas = this.quebrarTexto(numerosFormatados, 56)
    linhas.forEach(linha => {
      console.log(`║  ${linha.padEnd(56)}║`)
    })

    console.log('╚════════════════════════════════════════════════════════════╝\n')


  }
 
exibirAdversarios() {

  const nomesBots =

    this.botsSelecionados.length > 0

      ? this.botsSelecionados

      : this.cartelas.slice(1).map(cartela => cartela.nome);
 
  const largura = 58;
 
  console.log('\n╔════════════════════════════════════════════════════════════╗');

  console.log('║                  🎲 PARTIDA INICIADA 🎲                  ║');

  console.log('╠════════════════════════════════════════════════════════════╣');
 
  console.log(`║ ${`Bom jogo, ${this.nomeUsuario}!`.padEnd(largura)}║`);

  console.log(`║ ${''.padEnd(largura)}║`);
 
  const linhas = this.quebrarTexto(

    `Seus adversários são: ${nomesBots.join(', ')}`,

    largura

  );
 
  for (const linha of linhas) {

    console.log(`║ ${linha.padEnd(largura)}║`);

  }
 
  console.log('╚════════════════════════════════════════════════════════════╝\n');

}
 
exibirMensagemRodada(marcou) {

  const mensagens = marcou

    ? this.mensagensAcertou

    : this.mensagensErrou;
 
  this.mensagemRodada =

    mensagens[Math.floor(Math.random() * mensagens.length)];

}
 
async exibirAnimacaoSorteio(numero) {

  console.log('🎲 Sorteando a próxima bola...')
 
  for (let i = 0; i < 3; i++) {

    process.stdout.write('● ')

    await new Promise(resolve => setTimeout(resolve, 300))

  }
 
  console.log('\n')

  console.log('╔════════════════════════════════════════════╗')

  console.log(`║   BOLA SORTEADA: ${String(numero).padStart(2, '0')}              ║`)

  console.log('╚════════════════════════════════════════════╝')

  console.log('')

}
 
  async exibirAnimacaoSorteio(numero) {

    console.log('🎲 Sorteando a próxima bola...')

    for (let i = 0; i < 3; i++) {

      process.stdout.write('● ')

      await new Promise(resolve => setTimeout(resolve, 300))

    }

    console.log('\n')

    console.log('╔════════════════════════════════════════════╗')

    console.log(`║   BOLA SORTEADA: ${String(numero).padStart(2, '0')}              ║`)

    console.log('╚════════════════════════════════════════════╝')

    console.log('')

  }
 
  async iniciar() {

    try {

      const nomeUsuario = await this.solicitarNomeUsuario()

      this.inicializarJogadores(nomeUsuario)
 
      this.limparTela()

      this.exibirAdversarios()
 
      await this.aguardarEnter()
 
      while (this.jogoAtivo) {

        const numeroSorteado = this.globo.sortear()
 
        if (numeroSorteado === null) {

          this.limparTela()

          console.log('\n╔════════════════════════════════════════════════════════════╗')

          console.log('║         Todos os números foram sorteados.                  ║')

          console.log('║              Ninguém completou a cartela!                  ║')

          console.log('╚════════════════════════════════════════════════════════════╝\n')

          break

        }
 
        this.rodada++

        this.ultimoNumeroSorteado = numeroSorteado
 
        this.limparTela()

        console.log(`\n🎯 Preparando a rodada ${this.rodada}...`)

        await this.exibirAnimacaoSorteio(numeroSorteado)

        const usuarioMarcou = this.marcarNumeroEmTodas(numeroSorteado);

        this.exibirMensagemRodada(usuarioMarcou);
 
        const vencedores = this.verificarVencedores()

        if (vencedores.length > 0) {

          this.anunciarVencedores(vencedores)

          break

        }
 
        this.limparTela()

        this.exibirInfoRodada()

        this.exibirCartelaUsuario()
 
        await this.aguardarEnter()

      }
 
      if (this.rl && !this.rl.closed) {

        this.rl.close()

      }

    } catch (erro) {

      console.error('Erro ao executar o jogo:', erro)

      if (this.rl && !this.rl.closed) {

        this.rl.close()

      }

    }

  }

}
 
if (process.argv[1] && process.argv[1].endsWith('jogo.js')) {

  const jogo = new Jogo()

  jogo.iniciar()

}
 
 