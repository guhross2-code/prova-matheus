const config = {
  fraseInicio: "Fase 1: Pegue as moedas e chegue até a bandeira!",
  fraseFase2: "Fase 2: Cuidado com os buracos e inimigos mais rápidos!",
  fraseVitoriaFinal: "Parabéns! Você zerou as 2 fases! Aperte Enter para jogar de novo.",
  fraseDerrota: "Ops! Tente de novo.",
  velocidade: 8,
  forcaDoPulo: 15,
  gravidade: 0.99
};

let tela = document.querySelector("#tela");
let pincel = tela.getContext("2d");

let larguraDaTela = 800;
let alturaDaTela = 400;
tela.width = larguraDaTela * 2;
tela.height = alturaDaTela * 2;
pincel.scale(2, 2);
let mensagem = document.querySelector("#mensagem");

function carregarImagem(nomeDoArquivo) {
  let imagem = new Image();
  imagem.src = "imagens/" + nomeDoArquivo;
  return imagem;
}

let imagens = {
  heroi: carregarImagem("heroi.png"),
  inimigo: carregarImagem("inimigo.png"),
  moeda: carregarImagem("moeda.png"),
  nuvem: carregarImagem("nuvem.png"),
  morro: carregarImagem("morro.png"),
  arvore: carregarImagem("arvore.png"),
  bandeira: carregarImagem("bandeira.png")
};

let heroi = {
  x: 60,
  y: 200,
  largura: 46,
  altura: 56,
  velocidadeY: 0,
  noChao: false,
  olhandoParaTras: false
};

let faseAtual = 1;
let moedasPegas = 0;
let estado = "jogando";
let camera = 0;
let tempo = 0;

const fases = {
  1: {
    larguraDaFase: 3200,
    corDoCeuEmCima: "#4FB6F0",
    corDoCeuEmbaixo: "#DFF6FF",
    corDoChao: "#8B5A2B",
    corDaGrama: "#4CAF50",
    corDosBlocos: "#E2572B",
    chao: [
      { x: 0,    y: 340, largura: 900,  altura: 60 },
      { x: 1000, y: 340, largura: 900,  altura: 60 },
      { x: 2020, y: 340, largura: 1180, altura: 60 }
    ],
    blocos: [
      { x: 300,  y: 250, largura: 120, altura: 24 },
      { x: 520,  y: 190, largura: 120, altura: 24 },
      { x: 1150, y: 250, largura: 120, altura: 24 },
      { x: 1400, y: 200, largura: 160, altura: 24 },
      { x: 2200, y: 250, largura: 120, altura: 24 },
      { x: 2450, y: 190, largura: 120, altura: 24 },
      { x: 2800, y: 290, largura: 60,  altura: 50 }
    ],
    moedas: [
      { x: 345,  y: 205 }, { x: 565,  y: 145 }, { x: 720,  y: 300 },
      { x: 938,  y: 230 }, { x: 1195, y: 205 }, { x: 1465, y: 155 },
      { x: 1700, y: 300 }, { x: 1948, y: 230 }, { x: 2245, y: 205 },
      { x: 2495, y: 145 }, { x: 2700, y: 300 }
    ],
    inimigos: [
      { x: 650,  de: 480,  ate: 850,  passo: 1.5 },
      { x: 1500, de: 1250, ate: 1850, passo: 2 },
      { x: 2400, de: 2100, ate: 2740, passo: 2.5 }
    ],
    enfeites: [
      { imagem: "morro",  x: 500,  y: 190, largura: 360, altura: 160 },
      { imagem: "morro",  x: 1300, y: 190, largura: 360, altura: 160 },
      { imagem: "morro",  x: 2500, y: 190, largura: 360, altura: 160 },
      { imagem: "arvore", x: 80,   y: 210, largura: 90,  altura: 130 },
      { imagem: "arvore", x: 1080, y: 210, largura: 90,  altura: 130 },
      { imagem: "arvore", x: 2080, y: 210, largura: 90,  altura: 130 },
      { imagem: "arvore", x: 2920, y: 210, largura: 90,  altura: 130 },
      { imagem: "nuvem",  x: 200,  y: 40,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 700,  y: 80,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 1300, y: 30,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 1900, y: 70,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 2600, y: 40,  largura: 160, altura: 70 }
    ],
    bandeira: { x: 3060, y: 220, largura: 60, altura: 120 }
  },
  2: {
    larguraDaFase: 3800,
    corDoCeuEmCima: "#2C1E4A",
    corDoCeuEmbaixo: "#F3904F",
    corDoChao: "#5D4037",
    corDaGrama: "#2E7D32",
    corDosBlocos: "#D84315",
    chao: [
      { x: 0,    y: 340, largura: 750,  altura: 60 },
      { x: 880,  y: 340, largura: 720,  altura: 60 },
      { x: 1750, y: 340, largura: 800,  altura: 60 },
      { x: 2720, y: 340, largura: 1080, altura: 60 }
    ],
    blocos: [
      { x: 260,  y: 250, largura: 100, altura: 24 },
      { x: 450,  y: 185, largura: 110, altura: 24 },
      { x: 765,  y: 270, largura: 90,  altura: 24 },
      { x: 1050, y: 240, largura: 120, altura: 24 },
      { x: 1280, y: 175, largura: 120, altura: 24 },
      { x: 1615, y: 260, largura: 110, altura: 24 },
      { x: 1950, y: 240, largura: 120, altura: 24 },
      { x: 2200, y: 180, largura: 140, altura: 24 },
      { x: 2580, y: 265, largura: 110, altura: 24 },
      { x: 3000, y: 250, largura: 120, altura: 24 },
      { x: 3250, y: 190, largura: 120, altura: 24 },
      { x: 3480, y: 290, largura: 60,  altura: 50 }
    ],
    moedas: [
      { x: 298,  y: 205 }, { x: 493,  y: 140 }, { x: 798,  y: 225 },
      { x: 1098, y: 195 }, { x: 1328, y: 130 }, { x: 1480, y: 300 },
      { x: 1658, y: 215 }, { x: 1998, y: 195 }, { x: 2258, y: 135 },
      { x: 2623, y: 220 }, { x: 2880, y: 300 }, { x: 3048, y: 205 },
      { x: 3298, y: 145 }, { x: 3498, y: 245 }
    ],
    inimigos: [
      { x: 550,  de: 400,  ate: 700,  passo: 2.5 },
      { x: 1200, de: 920,  ate: 1550, passo: 3.0 },
      { x: 2100, de: 1800, ate: 2500, passo: 3.2 },
      { x: 2950, de: 2750, ate: 3200, passo: 3.5 },
      { x: 3350, de: 3150, ate: 3430, passo: 3.8 }
    ],
    enfeites: [
      { imagem: "morro",  x: 350,  y: 190, largura: 360, altura: 160 },
      { imagem: "morro",  x: 1150, y: 190, largura: 360, altura: 160 },
      { imagem: "morro",  x: 2050, y: 190, largura: 360, altura: 160 },
      { imagem: "morro",  x: 2950, y: 190, largura: 360, altura: 160 },
      { imagem: "arvore", x: 90,   y: 210, largura: 90,  altura: 130 },
      { imagem: "arvore", x: 930,  y: 210, largura: 90,  altura: 130 },
      { imagem: "arvore", x: 1800, y: 210, largura: 90,  altura: 130 },
      { imagem: "arvore", x: 2770, y: 210, largura: 90,  altura: 130 },
      { imagem: "nuvem",  x: 180,  y: 45,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 800,  y: 75,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 1500, y: 35,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 2300, y: 65,  largura: 160, altura: 70 },
      { imagem: "nuvem",  x: 3100, y: 40,  largura: 160, altura: 70 }
    ],
    bandeira: { x: 3640, y: 220, largura: 60, altura: 120 }
  }
};

let larguraDaFase = 0;
let visualDaFase = {};
let chao = [];
let blocos = [];
let moedas = [];
let inimigos = [];
let enfeites = [];
let bandeira = {};

let teclas = {};

document.addEventListener("keydown", function (evento) {
  teclas[evento.key] = true;
  if (evento.key === " " || evento.key.startsWith("Arrow")) {
    evento.preventDefault();
  }
  if (evento.key === "Enter") {
    carregarFase(1, config.fraseInicio);
  }
});

document.addEventListener("keyup", function (evento) {
  teclas[evento.key] = false;
});

function encostou(a, b) {
  return a.x < b.x + b.largura &&
         a.x + a.largura > b.x &&
         a.y < b.y + b.altura &&
         a.y + a.altura > b.y;
}

function carregarFase(numeroDaFase, frase) {
  faseAtual = numeroDaFase;
  let dados = fases[faseAtual];

  larguraDaFase = dados.larguraDaFase;
  visualDaFase = {
    corDoCeuEmCima: dados.corDoCeuEmCima,
    corDoCeuEmbaixo: dados.corDoCeuEmbaixo,
    corDoChao: dados.corDoChao,
    corDaGrama: dados.corDaGrama,
    corDosBlocos: dados.corDosBlocos
  };

  chao = dados.chao;
  blocos = dados.blocos;
  enfeites = dados.enfeites;
  bandeira = dados.bandeira;

  moedas = dados.moedas.map(function (m) {
    return { x: m.x, y: m.y, pegou: false };
  });

  inimigos = dados.inimigos.map(function (i) {
    return { x: i.x, de: i.de, ate: i.ate, passo: i.passo, vivo: true };
  });

  heroi.x = 60;
  heroi.y = 200;
  heroi.velocidadeY = 0;
  heroi.noChao = false;
  heroi.olhandoParaTras = false;

  moedasPegas = 0;
  estado = "jogando";
  camera = 0;
  mensagem.textContent = frase;
}

function atualizar() {
  if (estado === "venceu") {
    return;
  }

  tempo = tempo + 1;
  let solidos = chao.concat(blocos);

  let passo = 0;
  if (teclas["ArrowRight"]) {
    passo = config.velocidade;
    heroi.olhandoParaTras = false;
  }
  if (teclas["ArrowLeft"]) {
    passo = -config.velocidade;
    heroi.olhandoParaTras = true;
  }

  heroi.x = heroi.x + passo;
  if (heroi.x < 0) {
    heroi.x = 0;
  }

  for (let solido of solidos) {
    if (encostou(heroi, solido)) {
      if (passo > 0) {
        heroi.x = solido.x - heroi.largura;
      } else if (passo < 0) {
        heroi.x = solido.x + solido.largura;
      }
    }
  }

  if ((teclas[" "] || teclas["ArrowUp"]) && heroi.noChao) {
    heroi.velocidadeY = -config.forcaDoPulo;
  }

  heroi.velocidadeY = heroi.velocidadeY + config.gravidade;
  heroi.y = heroi.y + heroi.velocidadeY;
  heroi.noChao = false;

  for (let solido of solidos) {
    if (encostou(heroi, solido)) {
      if (heroi.velocidadeY > 0) {
        heroi.y = solido.y - heroi.altura;
        heroi.noChao = true;
      } else {
        heroi.y = solido.y + solido.altura;
      }
      heroi.velocidadeY = 0;
    }
  }

  for (let moeda of moedas) {
    let caixa = { x: moeda.x, y: moeda.y, largura: 24, altura: 24 };
    if (!moeda.pegou && encostou(heroi, caixa)) {
      moeda.pegou = true;
      moedasPegas = moedasPegas + 1;
    }
  }

  for (let inimigo of inimigos) {
    if (!inimigo.vivo) {
      continue;
    }

    inimigo.x = inimigo.x + inimigo.passo;
    if (inimigo.x < inimigo.de || inimigo.x > inimigo.ate) {
      inimigo.passo = -inimigo.passo;
    }

    let caixa = { x: inimigo.x, y: 304, largura: 44, altura: 36 };
    if (encostou(heroi, caixa)) {
      if (heroi.velocidadeY > 0 && heroi.y + heroi.altura < caixa.y + 24) {
        inimigo.vivo = false;
        heroi.velocidadeY = -8;
      } else {
        carregarFase(faseAtual, config.fraseDerrota + " (Fase " + faseAtual + ")");
        return;
      }
    }
  }

  if (heroi.y > alturaDaTela) {
    carregarFase(faseAtual, config.fraseDerrota + " (Fase " + faseAtual + ")");
    return;
  }

  if (encostou(heroi, bandeira)) {
    if (faseAtual === 1) {
      carregarFase(2, config.fraseFase2);
      return;
    } else {
      estado = "venceu";
      mensagem.textContent = config.fraseVitoriaFinal + " Moedas da Fase 2: " + moedasPegas + " de " + moedas.length + ".";
    }
  }

  camera = heroi.x - 300;
  if (camera < 0) {
    camera = 0;
  }
  if (camera > larguraDaFase - larguraDaTela) {
    camera = larguraDaFase - larguraDaTela;
  }
}

function desenharImagem(imagem, x, y, largura, altura, corReserva) {
  if (imagem.complete && imagem.naturalWidth > 0) {
    pincel.drawImage(imagem, x, y, largura, altura);
  } else {
    pincel.fillStyle = corReserva;
    pincel.fillRect(x, y, largura, altura);
  }
}

function desenhar() {
  let ceu = pincel.createLinearGradient(0, 0, 0, alturaDaTela);
  ceu.addColorStop(0, visualDaFase.corDoCeuEmCima);
  ceu.addColorStop(1, visualDaFase.corDoCeuEmbaixo);
  pincel.fillStyle = ceu;
  pincel.fillRect(0, 0, larguraDaTela, alturaDaTela);

  for (let enfeite of enfeites) {
    let x = enfeite.x - camera;
    if (enfeite.imagem === "nuvem") {
      x = enfeite.x - camera * 0.4;
    }
    desenharImagem(imagens[enfeite.imagem], x, enfeite.y, enfeite.largura, enfeite.altura, "#FFFFFF");
  }

  for (let pedaco of chao) {
    let x = pedaco.x - camera;
    pincel.fillStyle = visualDaFase.corDoChao;
    pincel.fillRect(x, pedaco.y, pedaco.largura, pedaco.altura);
    pincel.fillStyle = visualDaFase.corDaGrama;
    pincel.fillRect(x, pedaco.y, pedaco.largura, 14);
    pincel.fillStyle = "rgba(0, 0, 0, 0.18)";
    pincel.fillRect(x, pedaco.y + 14, pedaco.largura, 4);
  }

  for (let bloco of blocos) {
    let x = bloco.x - camera;
    pincel.fillStyle = visualDaFase.corDosBlocos;
    pincel.fillRect(x, bloco.y, bloco.largura, bloco.altura);
    pincel.fillStyle = "rgba(255, 255, 255, 0.35)";
    pincel.fillRect(x, bloco.y, bloco.largura, 5);
    pincel.fillStyle = "rgba(0, 0, 0, 0.25)";
    pincel.fillRect(x, bloco.y + bloco.altura - 5, bloco.largura, 5);
    pincel.strokeStyle = "#1E1E2A";
    pincel.lineWidth = 2;
    pincel.strokeRect(x, bloco.y, bloco.largura, bloco.altura);
  }

  let balanco = Math.sin(tempo / 12) * 3;
  for (let moeda of moedas) {
    if (!moeda.pegou) {
      desenharImagem(imagens.moeda, moeda.x - camera, moeda.y + balanco, 24, 24, "#FFD23F");
    }
  }

  for (let inimigo of inimigos) {
    if (inimigo.vivo) {
      desenharImagem(imagens.inimigo, inimigo.x - camera, 304, 44, 36, "#8E44AD");
    }
  }

  desenharImagem(imagens.bandeira, bandeira.x - camera, bandeira.y, bandeira.largura, bandeira.altura, "#FF6B35");

  let xDoHeroi = heroi.x - camera;
  if (heroi.olhandoParaTras) {
    pincel.save();
    pincel.translate(xDoHeroi + heroi.largura, heroi.y);
    pincel.scale(-1, 1);
    desenharImagem(imagens.heroi, 0, 0, heroi.largura, heroi.altura, "#2EC4B6");
    pincel.restore();
  } else {
    desenharImagem(imagens.heroi, xDoHeroi, heroi.y, heroi.largura, heroi.altura, "#2EC4B6");
  }

  pincel.fillStyle = "rgba(255, 255, 255, 0.85)";
  pincel.fillRect(12, 12, 245, 36);
  pincel.fillStyle = "#1E1E2A";
  pincel.font = "bold 18px Arial";
  pincel.fillText("Fase " + faseAtual + " |", 22, 36);
  desenharImagem(imagens.moeda, 92, 18, 24, 24, "#FFD23F");
  pincel.fillText(moedasPegas + " de " + moedas.length, 124, 36);
}

function repetir() {
  atualizar();
  desenhar();
  requestAnimationFrame(repetir);
}

carregarFase(1, config.fraseInicio);
repetir();