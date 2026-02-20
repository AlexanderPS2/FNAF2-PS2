//0
import { ImageAnimation } from "modulo/animation.js";
import { night1 } from "modulo/night1.js";
import { loadImage } from "modulo/loadimage.js";

const title  = new Image("assets/title/hud/titlee.png");

const toysAll          = new Image("assets/title/1.png");
const witheredFreddy   = new Image("assets/title/2.png");
const witheredChica    = new Image("assets/title/3.png");
const witheredBonnie   = new Image("assets/title/4.png");

const selectImg = new Image("assets/title/hud/select.png");
const newgame   = new Image("assets/title/hud/new_game.png");
const continue1 = new Image("assets/title/hud/continue.png");
const newspaper = new Image("assets/title/paper.png");
const version   = new Image("assets/title/hud/version.png");
const scott     = loadImage("assets/title/hud/scott.png",180,14);

const night1Tag = new Image("assets/title/night1.png"); 

const music = Sound.Stream("assets/music/background.wav");
const sfxMove = Sound.Sfx("assets/sfx/blip3.adp");

const nw = newspaper.width;
const nh = newspaper.height;
const ns = 1.4;
newspaper.width  = nw * ns;
newspaper.height = nh * ns;

const images = [
    toysAll,
    witheredFreddy,
    witheredChica,
    witheredBonnie
];

let currentImage = 0;
let lastImage = 0;

const warningImg = new Image("assets/title/advertencia.png", RAM);
warningImg.optimize();

let state = 0;

const warnTimer = Timer.new();
Timer.setTime(warnTimer, 0);
const WARNING_TIME = 3000000;

let fadeAlpha = 255;

const timer = Timer.new();
Timer.setTime(timer, 0);

const pad = Pads.get(0);
const font = new Font();

const anim = new ImageAnimation([
    new Image("assets/title/statica/1.png",RAM),
    new Image("assets/title/statica/2.png",RAM),
    new Image("assets/title/statica/3.png",RAM),
    new Image("assets/title/statica/4.png",RAM),
    new Image("assets/title/statica/5.png",RAM)
],1100,true);

anim.scale = 1.4;

// ANIMACIÓN QUE NO SE REPLICA
const introAnim = new ImageAnimation([
    new Image("assets/title/transicion/1.png", RAM),
    new Image("assets/title/transicion/2.png", RAM),
    new Image("assets/title/transicion/3.png", RAM),
    new Image("assets/title/transicion/4.png", RAM),
    new Image("assets/title/transicion/5.png", RAM),
], 500, false); 
introAnim.scale = 1.4;

const introTimer = Timer.new();
Timer.setTime(introTimer, 0);

let option = 0;
const newsTimer = Timer.new();
Timer.setTime(newsTimer,0);

// ================= LOOP PRINCIPAL =================
while (true) {

    pad.update();
    Screen.clear();
    const canvas = Screen.getMode();

    // ---------- WARNING FADE IN ----------
    if(state === 0){
        const wx = (canvas.width/2)-(warningImg.width/2);
        const wy = (canvas.height/2)-(warningImg.height/2);
        warningImg.draw(wx, wy);
        Draw.rect(0,0,canvas.width,canvas.height, Color.new(0,0,0, fadeAlpha));
        fadeAlpha -= 5;
        if(fadeAlpha <= 0){
            fadeAlpha = 0;
            state = 1;
            Timer.reset(warnTimer);
        }
    }

    // ---------- WARNING MOSTRANDO ----------
    else if(state === 1){
        const nowWarn = Timer.getTime(warnTimer);
        const wx = (canvas.width/2)-(warningImg.width/2);
        const wy = (canvas.height/2)-(warningImg.height/2);
        warningImg.draw(wx, wy);
        if(nowWarn >= WARNING_TIME) state = 2;
    }

    // ---------- WARNING FADE OUT ----------
    else if(state === 2){
        const wx = (canvas.width/2)-(warningImg.width/2);
        const wy = (canvas.height/2)-(warningImg.height/2);
        warningImg.draw(wx, wy);
        Draw.rect(0,0,canvas.width,canvas.height, Color.new(0,0,0, fadeAlpha));
        fadeAlpha += 5;
        if(fadeAlpha >= 255){
            fadeAlpha = 255;
            state = 3;
        }
    }

    // ================= MENU BACKGROUND =================
    else if(state >= 3 && state <= 5){
        const now = Timer.getTime(timer);
        if(now >= 900000) {
            do {
                currentImage = Math.floor(Math.random()*images.length);
            } while(currentImage === lastImage);
            lastImage = currentImage;
            Timer.reset(timer);
        }

        const base = images[currentImage];
        const w = base.width;
        const h = base.height;
        const scaleImage = 1.4;
        base.width  = w * scaleImage;
        base.height = h * scaleImage;

        const x = (canvas.width/2)-(base.width/2);
        const y = (canvas.height/2)-(base.height/2);
        base.draw(x, y);
        base.width  = w;
        base.height = h;

        anim.update();
        const fw = anim.frames[0].width  * anim.scale;
        const fh = anim.frames[0].height * anim.scale;
        const ax = (canvas.width/2)-(fw/2);
        const ay = canvas.height - fh - 40 + 40;
        anim.draw(ax, ay);

        title.draw(60,30);
        newgame.draw(60,280);
        continue1.draw(60,320);
        scott.draw(445,480);
        version.draw(10,480);

        const menuY = canvas.height - 220;
        const selY = (option === 0) ? menuY : (menuY + 40);
        selectImg.draw(7, selY - 10);

        if(state === 4){
            if(pad.justPressed(Pads.DOWN)){ option = 1; sfxMove.play(); }
            if(pad.justPressed(Pads.UP)){ option = 0; sfxMove.play(); }
            if(pad.justPressed(Pads.CROSS)){
                if(option === 0){ state = 5; fadeAlpha = 0; }
            }
        }

        if(state === 3){
            Draw.rect(0,0,canvas.width,canvas.height, Color.new(0,0,0, fadeAlpha));
            fadeAlpha -= 5;
            if(fadeAlpha <= 0){ fadeAlpha = 0; state = 4; }
        }

        if(state === 5){
            Draw.rect(0,0,canvas.width,canvas.height, Color.new(0,0,0, fadeAlpha));
            fadeAlpha += 5;
            if(fadeAlpha >= 255){
                fadeAlpha = 255;
                state = 6;
                Timer.reset(newsTimer);
            }
        }
        
        music.repeat = true;
        music.play();
    }

    // ---------- NEWSPAPER ----------
    else if(state === 6 || state === 7 || state === 8){
        const nx = (canvas.width/2)-(newspaper.width/2);
        const ny = (canvas.height/2)-(newspaper.height/2)+5;
        newspaper.draw(nx, ny);

        if(state === 6){
            Draw.rect(0,0,canvas.width,canvas.height, Color.new(0,0,0, fadeAlpha));
            fadeAlpha -= 5;
            if(fadeAlpha <= 0){ fadeAlpha = 0; state = 7; }
        }
        else if(state === 7){
            const nowN = Timer.getTime(newsTimer);
            if(nowN >= 7000000){ state = 8; fadeAlpha = 0; }
        }
        else if(state === 8){
            Draw.rect(0,0,canvas.width,canvas.height, Color.new(0,0,0, fadeAlpha));
            fadeAlpha += 5;
            if(fadeAlpha >= 255){
                fadeAlpha = 255;
                state = 9; 
                Timer.reset(introTimer);
                introAnim.index = 0; // Reiniciar animación para que empiece de cero
            }
        }
    }



    // ---------- SALIDA SEGURA ----------
    else if(state === 9){

        night1(); 
        break; 
    }

    Screen.flip();
}