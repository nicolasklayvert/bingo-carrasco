# 🎲 Bingo Carrasco

Este projeto é uma versão refatorada e mais completa do clássico jogo de bingo, criada para funcionar no terminal com uma experiência mais organizada, interativa e fácil de entender. A ideia é simples: o jogador entra no jogo, recebe uma cartela, acompanha os números sorteados e tenta completar a cartela antes dos demais jogadores.

A grande diferença desta versão é que ela foi reorganizada para ficar mais profissional, com uma estrutura mais limpa, menos sujeita a erros e mais fácil de manter. O projeto foi pensado para ser compreensível por qualquer pessoa, inclusive por quem está começando a conhecer programação.

## O que mudou da versão antiga para a versão nova

A versão antiga já tinha a lógica básica do bingo, mas estava mais simples e menos robusta. A versão nova trouxe melhorias importantes em vários pontos:

- melhor organização do código;
- separação de responsabilidades em módulos diferentes;
- correção de problemas que afetavam a integração entre as partes do sistema;
- interface mais amigável para o usuário;
- melhor tratamento de entradas e cenários inesperados;
- experiência visual mais clara durante o jogo.

Em resumo, a versão nova não só funciona melhor, mas também está muito mais preparada para evoluir no futuro.

## Como o projeto está organizado

O projeto foi dividido em partes com funções bem definidas:

- Globo: responsável por controlar o sorteio dos números.
- Cartela: responsável por representar a cartela de cada jogador.
- Jogo: responsável por controlar o fluxo principal da partida.

Essa separação faz com que cada parte tenha uma função específica, o que deixa o código mais limpo e mais fácil de entender.

## Principais funcionalidades

### 1. Entrada do usuário
No início da partida, o jogo solicita o nome do jogador. Isso deixa a experiência mais personalizada e mais próxima de uma partida real.

### 2. Cartela do jogador
Cada jogador recebe uma cartela com 15 números únicos. Os números são organizados de forma visual e os números marcados ganham destaque.

### 3. Sorteio dos números
Os números são sorteados de forma aleatória e o histórico é acumulado ao longo da partida. O jogador consegue acompanhar o que já saiu.

### 4. Fluxo interativo do jogo
O jogo passa por rodadas e, a cada rodada, o usuário pode avançar pressionando Enter. Isso deixa a experiência mais controlada e mais fácil de acompanhar.

### 5. Tratamento de erros e entradas
O sistema passou a validar entradas do usuário e tratar situações inesperadas de forma mais segura. Isso reduz a chance de quebrar o fluxo do jogo.

### 6. Bots com nomes sorteados
A partida conta com o usuário e bots com nomes famosos, polêmicos e variados. O nome Prof. Carrasco é sempre mantido fixo, enquanto os demais nomes são escolhidos de forma aleatória.

## Estrutura do projeto

```text
bingo-carrasco/
├── package.json
├── test.js
├── README.md
└── src/
    ├── globo.js
    ├── cartela.js
    └── jogo.js
```

## Arquivos principais

### src/globo.js
Este arquivo representa o globo do bingo. Ele é responsável por:

- guardar a lista de números disponíveis;
- sortear um número por vez;
- manter o histórico dos números já sorteados;
- informar quantos números ainda restam.

### src/cartela.js
Este arquivo representa a cartela de cada jogador. Ele é responsável por:

- gerar uma cartela com números únicos;
- marcar os números que foram sorteados;
- verificar se a cartela foi completada;
- exibir a cartela de forma visual no terminal.

### src/jogo.js
Este arquivo controla a partida inteira. Ele é responsável por:

- pedir o nome do usuário;
- criar os jogadores da partida;
- sortear os bots que participarão da rodada;
- controlar as rodadas;
- exibir a cartela do usuário;
- anunciar o vencedor ou um empate.

## Como executar o projeto

### Instalar dependências
Este projeto não precisa de dependências externas. Basta ter o Node.js instalado.

### Iniciar o jogo
```bash
npm start
```

Ou diretamente:

```bash
node src/jogo.js
```

### Executar testes
```bash
npm test
```

## Como funciona uma partida

1. O jogo começa com uma mensagem de boas-vindas.
2. O usuário digita o nome.
3. A partida é montada com o usuário e os bots escolhidos.
4. O sistema sorteia um número.
5. O número é marcado nas cartelas.
6. A tela mostra o estado atual da rodada.
7. O usuário pode avançar para a próxima rodada.
8. Quando alguém completa a cartela, o jogo anuncia o vencedor ou o empate.

## Melhorias de experiência do usuário

Além da lógica do bingo, a nova versão trouxe melhorias visuais e de usabilidade:

- mensagens mais claras no terminal;
- destaque visual para os números marcados;
- animação de sorteio para deixar a partida mais dinâmica;
- exibição organizada das rodadas;
- melhor tratamento de entrada e encerramento.

## Validação do projeto

O projeto foi testado tanto em modo de testes automáticos quanto em execução real no terminal. Isso garantiu que:

- os módulos funcionam corretamente;
- o sorteio de números está funcionando;
- as cartelas são geradas de forma adequada;
- as validações de entrada funcionam;
- o fluxo de jogo acontece de forma estável.

## Regras de bots

A versão atual segue duas regras principais para os bots:

- Prof. Carrasco está presente em todas as partidas;
- os demais bots são sorteados entre uma lista com nomes famosos, polêmicos e variados.

Isso deixa cada partida com um clima diferente e mais interessante.

## Observações finais

Este projeto foi pensado para ser simples de usar, mas também com uma estrutura mais profissional. A ideia é que qualquer pessoa consiga entender o funcionamento do jogo, acompanhar a evolução do código e até continuar desenvolvendo o projeto no futuro.

Em outras palavras, a nova versão do Bingo Carrasco é mais organizada, mais interativa, mais divertida e mais preparada para crescer.
