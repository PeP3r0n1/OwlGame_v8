const canvas = document.getElementById('floresta');
const ctx = canvas.getContext('2d');

//==========================================
//FUNDO
//==========================================
const fundo =new Image();
fundo.src ='pixil-frame-0 (2).png';//Cria o background

//==========================================
//CORUJA
//==========================================
const owlImg =new Image();
owlImg.src ='pixilart-drawing.gif';


let owl = {
    x : 50,
    y : 400,
    width : 50,
    height : 50,
    speed : 3
};

//==========================================
//SONS DO JOGO
//==========================================
//musica
const charge =new Audio('charge.ogg');
charge.loop = true;
charge.volume =0.4;

//som
const pop =new Audio('pop.ogg');
pop.volume = 0.4;

//==========================================
//CONTROLE DO PERSONAGEM
//==========================================
let up =false;
let down =false;

//QUANDO A TECLA É PRESSIONADA
document.addEventListener('keydown',(event =>{
    if (event.key==='ArrowUp') {
        up =true;
    }

    if (event.key==='ArrowDown') {
        down =true;
    }

    //Reiniciar o jogo com a tecla R
    if (event.key==='r'&& !ctrl) {
        restartGame();
    }

}));

//QUANDO A TECLA É SOLTA
document.addEventListener('keyup',(event =>{
    if (event.key==='ArrowUp') {
        up = false;
    }

    if (event.key==='ArrowDown') {
        down =false;
    }

}));


//==========================================
//ARVORES
//==========================================
const treeImg =new Image();//cria arvore(obstaculo)
treeImg.src ='pixil-frame-0 (4).png';

const coconutImg =new Image();//cria arvore(obstaculo)
coconutImg.src ='pixil-frame-0 (1) - cópia.png';

const rockImg =new Image();//cria arvore(obstaculo)
rockImg.src ='pixil-frame-0 - cópia.png';

//==========================================
//LISTA DE OBSTACULOS
//==========================================
let walls =[ 
    { x : canvas.width, y : 300, width : 100, height : 250, Speed : 2, img : treeImg},
    { x : canvas.width+20, y : 250, width : 85, height : 300, Speed : 1, img : coconutImg},
    { x : canvas.width+30, y : 50, width : 150, height : 150, Speed : 3, img : rockImg}
];

//==========================================
//COLISÃO
//==========================================
function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
 }

//==========================================
//CONTROLE
//==========================================
let ctrl = true;
let msg = false;

//==========================================
//FUNCÃO DE REINICIAR O JOGO
//==========================================
function restartGame() {
    //volta o personagen para a posição original
    owl.y = 400;

    //reposiciona as árvores
    walls.forEach(w=> {
        w.x = canvas.width + Math.random() * 300;
    });

    //liga o jogo novamente
    ctrl = true;

    msg = false;

    //reinicia a musica
    charge.currentTime = 0;
    charge.play();

}

//==========================================
//LOOP
//==========================================
function update() {
    
    //desenha o fundo
    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);

//==========================================
//MOVIMENTO DO PERSONAGEM
//==========================================
if (ctrl) {
    //sobe
    if (up&&owl.y>0) {
        owl.y = owl.y - owl.speed;
    }
    //desce
    if (down&&owl.y + owl.height< canvas.height) {
        owl.y = owl.y +owl.speed;
    }
};

    //desenha a coruja
    ctx.drawImage(owlImg, owl.x, owl.y, owl.width, owl.height);

    //percorre todas as arvores
    walls.forEach(w=> {

    //desenha as arvores
    ctx.drawImage(w.img, w.x, w.y, w.width, w.height);

    if (ctrl) {

    //movimento das arvores
    w.x = w.x - w.Speed;
    };

    //limite da tela
if (w.x + w.width<0) {
    w.x = canvas.width+Math.random()*400;
}

//==========================================
//COLISÃO
//==========================================
if (collision(owl, w)) {
    console.log('Colisão detectada');

    //parar movimento das arvores
    /*w.Speed = 0;*/    
    ctrl = false;
    msg = true;

    //som de colisão
    collisionSound.play();
    
    //para a musica
    charge.pause();
}
    });

//==========================================
//MENSAGEM NA TELA 
//==========================================
if (msg) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'white';
    ctx.font = '25px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Você Colidiu', canvas.width / 2, canvas.height / 2);
    ctx.fillText('PRESSIONE A TECLA R PARA VOLTAR' ,canvas.width /2 ,canvas.height /4);
}

    requestAnimationFrame(update);
}
//==========================================
//INICIA O JOGO -> com musica
//==========================================
charge.play();
update();