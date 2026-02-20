import { ImageAnimation } from "modulo/animation.js";
import { loadImage } from "modulo/loadimage.js";
import { SfxManager, StreamManager } from "modulo/SceneManager.js";

const pad = Pads.get(0);
const font = new Font("assets/font/font.ttf"); 

const BLACK = Color.new(0, 0, 0, 255);
const WHITE = Color.new(255, 255, 255, 255);
const RED   = Color.new(255, 0, 0, 255);
const GREEN = Color.new(0, 255, 0, 255);

const PANEL_W = 448;
const PANEL_H = 504;
const WORLD_WIDTH = PANEL_W * 3;
const SCREEN_WIDTH = 640;
 
const UI = {
    rec:        loadImage("assets/camera/rec.png", 30, 30),
    maskBtn:    loadImage("assets/hud/mask.png", 310, 30),
    camBtn:     loadImage("assets/hud/camera.png", 310, 30),
    battery:    loadImage("assets/hud/batery_4.png", 100, 50),
    camSelect:  loadImage("assets/camera/Labels/select.png", 36, 25),
    map:        loadImage("assets/camera/mapcamera/Monitorclean.png", 640, 512),
    btns: {
        leftGrey:   loadImage("assets/office/buttons/grey/1.png", 80, 80),
        leftGreen:  loadImage("assets/office/buttons/green/3.png", 80, 80),
        rightGrey:  loadImage("assets/office/buttons/grey/2.png", 80, 80),
        rightGreen: loadImage("assets/office/buttons/green/4.png", 80, 80)
    },
    // NUEVOS SPRITES PARA LA CAJA DE MUSICA
    windUpGrey:  loadImage("assets/camera/Labels/1.png", 150, 50),
    windUpGreen: loadImage("assets/camera/Labels/2.png", 150, 50)
};

const Office = {
    bg: {
        left:  loadImage("assets/office/office/dark/dark_ventL.png", PANEL_W, PANEL_H),
        mid:   loadImage("assets/office/office/dark/dark_hallway.png", PANEL_W, PANEL_H),
        right: loadImage("assets/office/office/dark/dark_ventR.png", PANEL_W, PANEL_H)
    },
    light: {
        left:  loadImage("assets/office/office/light/ventL/light_ventL.png", PANEL_W, PANEL_H),
        mid:   loadImage("assets/office/office/light/hallway/light_hallway.png", PANEL_W, PANEL_H),
        right: loadImage("assets/office/office/light/ventR/light_ventR.png", PANEL_W, PANEL_H)
    }
};

const Vents = {
    left:  { tc: loadImage("assets/office/office/light/ventL/toy_chica.png", PANEL_W, PANEL_H) },
    right: { tb: loadImage("assets/office/office/light/ventR/toy_bonnie.png", PANEL_W, PANEL_H) }
};

const Hallway = {
    tc:      loadImage("assets/office/office/light/hallway/toy_chica.png", PANEL_W, PANEL_H),
    tf_far:  loadImage("assets/office/office/light/hallway/toy_freddy.png", PANEL_W, PANEL_H),
    tf_near: loadImage("assets/office/office/light/hallway/toy_freddy_cerca.png", PANEL_W, PANEL_H)
};

function loadStatic(path) {
    let img = new Image(path, RAM); img.width *= 1.4; img.height *= 1.4; return img;
}
function loadPan(path) { 
    let img = new Image(path, RAM); img.width *= 1.4; img.height *= 1.4; return img; 
}

const camsD = [], camsL = [];
for(let i=1; i<=6; i++) {
    camsD[i-1] = loadStatic(`assets/camera/cam0${i}/1.png`);
    camsL[i-1] = loadStatic(`assets/camera/cam0${i}/2.png`);
}

const TB_cam2_light = loadStatic("assets/camera/cam02/5.png");
const TB_cam3_light = loadStatic("assets/camera/cam03/5.png");
const TB_cam4_dark = loadStatic("assets/camera/cam04/4.png");
const TB_cam4_light = loadStatic("assets/camera/cam04/5.png");
const TB_cam6_light = loadStatic("assets/camera/cam06/5.png"); 
const TC_cam1_light = loadStatic("assets/camera/cam01/3.png");
const TC_cam4_light = loadStatic("assets/camera/cam04/6.png");
const TC_cam5_light = loadStatic("assets/camera/cam05/3.png");

const panAssets = {
    7: { d: [loadPan("assets/camera/cam07/dark/1.png"), loadPan("assets/camera/cam07/dark/2.png")], 
        l: [loadPan("assets/camera/cam07/light/1.png"), loadPan("assets/camera/cam07/light/2.png")],
        tc_d: [loadPan("assets/camera/cam07/tc_dark/1.png"), loadPan("assets/camera/cam07/tc_dark/2.png")], 
        tc_l: [loadPan("assets/camera/cam07/tc_light/1.png"), loadPan("assets/camera/cam07/tc_light/2.png")] },
    8: { d: [loadPan("assets/camera/cam08/dark/1.png"), loadPan("assets/camera/cam08/dark/2.png")], 
        l: [loadPan("assets/camera/cam08/light_chica_bonnie_freddy/1.png"), loadPan("assets/camera/cam08/light_chica_bonnie_freddy/2.png")] },
    9: { d: [loadPan("assets/camera/cam09/dark/1.png"), loadPan("assets/camera/cam09/dark/2.png")],
        tf_d: [loadPan("assets/camera/cam09/dark_tf/1.png"), loadPan("assets/camera/cam09/dark_tf/2.png")],
        tf_l: [loadPan("assets/camera/cam09/light_tf/1.png"), loadPan("assets/camera/cam09/light_tf/2.png")],
        tb_d: [loadPan("assets/camera/cam09/dark_toys/1.png"), loadPan("assets/camera/cam09/dark_toys/2.png")],
        tb_l: [loadPan("assets/camera/cam09/light_toys/1.png"), loadPan("assets/camera/cam09/light_toys/2.png")],
        tf_tc_d: [loadPan("assets/camera/cam09/dark_tc_tf/1.png"), loadPan("assets/camera/cam09/dark_tc_tf/2.png")], 
        tf_tc_l: [loadPan("assets/camera/cam09/light_tc_tf/1.png"), loadPan("assets/camera/cam09/light_tc_tf/2.png")] },
    10: { d: [loadPan("assets/camera/cam10/dark_bb/1.png"), loadPan("assets/camera/cam10/dark_bb/2.png")],
        l: [loadPan("assets/camera/cam10/light_bb/1.png"), loadPan("assets/camera/cam10/light_bb/2.png")],
        tf_l: [loadPan("assets/camera/cam10/light_bb_freddy/1.png"), loadPan("assets/camera/cam10/light_bb_freddy/2.png")] },
    11: { d: [loadPan("assets/camera/cam11/dark/1.png"), loadPan("assets/camera/cam11/dark/2.png")],
           l: [loadPan("assets/camera/cam11/light/1.png"), loadPan("assets/camera/cam11/light/2.png")] },
    12: { d: [loadPan("assets/camera/cam12/dark/1.png"), loadPan("assets/camera/cam12/dark/2.png")],
           l: [loadPan("assets/camera/cam12/light_mangle/1.png"), loadPan("assets/camera/cam12/light_mangle/2.png")] }
};

const deskAnim = new ImageAnimation([
    new Image("assets/office/desk/1.png", RAM), new Image("assets/office/desk/2.png", RAM),
    new Image("assets/office/desk/3.png", RAM), new Image("assets/office/desk/4.png", RAM)
], 130, true);
deskAnim.scale = 1.4;

const maskFrames = [];
for (let i = 1; i <= 10; i++) {
    let img = new Image(`assets/office/mask/${i}.png`, RAM);
    img.width = 640; img.height = 512;
    maskFrames.push(img);
}
const maskAnimOn = new ImageAnimation([...maskFrames].reverse(), 200, false);
const maskAnimOff = new ImageAnimation(maskFrames, 200, false);
const maskStaticImg = maskFrames[0]; 

const monitorFrames = [];
for (let i = 1; i <= 11; i++) {
    let img = new Image(`assets/camera/open/${i}.png`, RAM);
    img.width = 640; img.height = 512;
    monitorFrames.push(img);
}
const animUp = new ImageAnimation(monitorFrames, 30, false);
const animDown = new ImageAnimation([...monitorFrames].reverse(), 30, false);

const staticAnim = new ImageAnimation([
    new Image("assets/camera/Static/1.png", RAM), new Image("assets/camera/Static/2.png", RAM),
    new Image("assets/camera/Static/3.png", RAM), new Image("assets/camera/Static/4.png", RAM),
    new Image("assets/camera/Static/5.png", RAM), new Image("assets/camera/Static/6.png", RAM)
], 110, true);
staticAnim.scale = 1.4;

const camMoveSfx = new SfxManager("assets/sfx/blip3.adp");
const sfxCamOpen = new SfxManager("assets/sfx/open_camara.adp");
const sfxCamExit = new SfxManager("assets/sfx/exit_camera.adp");
const sfxMaskOpen = new SfxManager("assets/sfx/open_mascara.adp");
const sfxMaskExit = new SfxManager("assets/sfx/exit_mascara.adp");
const sfxBreath = new StreamManager("assets/sfx/respiracion.ogg");

const camNames = ["Party Room 1", "Party Room 2", "Party Room 3", "Party Room 4", "Left Air Vent", "Right Air Vent", "Main Hall", "Parts/Service", "Show Stage", "Game Area", "Prize Corner", "Kid's Cove"];
const camsHUD = [{x:358,y:358},{x:440,y:359},{x:357,y:315},{x:444,y:314},{x:362,y:421},{x:433,y:421},{x:456,y:275},{x:358,y:266},{x:554,y:248},{x:511,y:326},{x:575,y:297},{x:564,y:359}];
const nav = [{L:-1,R:1,U:2,D:4},{L:0,R:-1,U:3,D:5},{L:-1,R:3,U:7,D:0},{L:2,R:10,U:6,D:1},{L:-1,R:5,U:0,D:-1},{L:4,R:11,U:1,D:-1},{L:7,R:8,U:-1,D:3},{L:-1,R:6,U:-1,D:2},{L:6,R:-1,U:-1,D:10},{L:1,R:11,U:10,D:11},{L:-1,R:-1,U:8,D:9},{L:-1,R:-1,U:9,D:-1}];

let gameState = 0, cameraX = 0, maskActive = false, camIndex = 8;
let pOff = new Array(13).fill(0), pDir = new Array(13).fill(1);
let hour = 12, nightTimer = 0, gameWin = false, musicBoxTimer = 2000; 
const HOUR_DURATION = 70000; 
let breathTick = 0; 

let TB_level = 0, TB_idx = 0, TB_inOffice = false, TB_officeTimer = 0, TB_maskTime = 0, TB_roll = 0;
const TB_ROUTE = [8, 2, 3, 1, 5]; 
let TC_level = 0, TC_idx = 0, TC_inOffice = false, TC_officeTimer = 0, TC_maskTime = 0, TC_roll = 0;
const TC_ROUTE = [8, 6, 99, 0, 4]; 
let TF_level = 0, TF_idx = 0, TF_officeTimer = 0, TF_maskTime = 0, TF_roll = 0;
const TF_ROUTE = [8, 9, 98, 99]; 

let timerTB = 0, timerTC = 0, timerTF = 1500, recTimer = 0, showRec = true, showDebug = false;

function pointInside(startX) {
    let zx = startX - cameraX;
    return (320 >= zx && 320 <= zx + PANEL_W);
}

function updateAIs(dt) {
    timerTB += dt;
    if (timerTB >= 5000 && !TB_inOffice) {
        timerTB = 0; TB_roll = (Math.floor(Math.random() * 20) + 1);
        if (TB_roll <= TB_level) {
            if (TB_idx < TB_ROUTE.length - 1) TB_idx++;
            else { TB_inOffice = true; TB_officeTimer = 0; }
        }
    }
    if (TB_inOffice) {
        TB_officeTimer += dt; if (TB_officeTimer >= 6000) gameState = 4;
        if (maskActive) { TB_maskTime += dt; if (TB_maskTime >= 3000) { TB_inOffice = false; TB_idx = 1; TB_officeTimer = 0; } } else TB_maskTime = 0;
    }

    timerTC += dt;
    if (timerTC >= 5000 && !TC_inOffice) {
        if (TC_idx > 0 || TB_idx > 0) {
            timerTC = 0; TC_roll = (Math.floor(Math.random() * 20) + 1);
            if (TC_roll <= TC_level) {
                if (TC_idx < TC_ROUTE.length - 1) TC_idx++;
                else { TC_inOffice = true; TC_officeTimer = 0; }
            }
        }
    }
    if (TC_inOffice) {
        TC_officeTimer += dt; if (TC_officeTimer >= 6000) gameState = 4;
        if (maskActive) { TC_maskTime += dt; if (TC_maskTime >= 3000) { TC_inOffice = false; TC_idx = 1; TC_officeTimer = 0; } } else TC_maskTime = 0;
    }

    timerTF += dt;
    if (timerTF >= 5000) {
        if (TF_idx > 0 || TC_idx > 0) {
            timerTF = 0; TF_roll = (Math.floor(Math.random() * 20) + 1);
            if (TF_ROUTE[TF_idx] !== 99) {
                if (TF_roll <= TF_level) { if (TF_idx < TF_ROUTE.length - 1) TF_idx++; }
            }
        }
    }
    if (TF_ROUTE[TF_idx] === 99) {
        TF_officeTimer += dt; if (TF_officeTimer >= 6000) gameState = 4;
        if (maskActive) { TF_maskTime += dt; if (TF_maskTime >= 3000) { TF_idx = 0; TF_officeTimer = 0; } } else TF_maskTime = 0;
    }
}

while (true) {
    pad.update();
    Screen.clear(BLACK);
    recTimer += 16; if(recTimer >= 850) { showRec = !showRec; recTimer = 0; }

    if (!gameWin && gameState !== 4) {
        updateAIs(16);
        nightTimer += 16;
        if (musicBoxTimer > 0) musicBoxTimer -= 1;

        if (nightTimer >= HOUR_DURATION) {
            nightTimer = 0;
            if (hour === 12) { hour = 1; TB_level = 2; TC_level = 2; TF_level = 0; } 
            else { hour++; if (hour === 2) { TB_level = 3; TF_level = 2; } if (hour === 6) gameWin = true; }
        }

        if (pad.justPressed(Pads.SELECT)) showDebug = !showDebug;

        if (gameState === 0 || gameState === 1 || gameState === 3) {
            if (pad.pressed(Pads.RIGHT)) cameraX += 6;
            if (pad.pressed(Pads.LEFT)) cameraX -= 6;
            cameraX = Math.max(0, Math.min(cameraX, WORLD_WIDTH - SCREEN_WIDTH));

            Office.bg.left.draw(-cameraX, 0);
            Office.bg.mid.draw(PANEL_W - cameraX, 0);
            Office.bg.right.draw(PANEL_W*2 - cameraX, 0);

            if(pad.pressed(Pads.CIRCLE) && !maskActive) {
                if(pointInside(0)) {
                    if (TC_inOffice) Vents.left.tc.draw(-cameraX, 0); 
                    else Office.light.left.draw(-cameraX, 0);
                }
                if(pointInside(PANEL_W)) {
                    if (TF_ROUTE[TF_idx] === 99) Hallway.tf_near.draw(PANEL_W - cameraX, 0);
                    else if (TF_ROUTE[TF_idx] === 98) Hallway.tf_far.draw(PANEL_W - cameraX, 0);
                    else if (TC_ROUTE[TC_idx] === 99) Hallway.tc.draw(PANEL_W - cameraX, 0);
                    else Office.light.mid.draw(PANEL_W - cameraX, 0);
                }
                if(pointInside(PANEL_W*2)) {
                    if (TB_inOffice) Vents.right.tb.draw(PANEL_W*2 - cameraX, 0); 
                    else Office.light.right.draw(PANEL_W*2 - cameraX, 0);
                }
            }

            deskAnim.update(); deskAnim.draw(520 - cameraX, 260);
            (pad.pressed(Pads.CIRCLE) && pointInside(0) && !maskActive ? UI.btns.leftGreen : UI.btns.leftGrey).draw(70 - cameraX, 243);
            (pad.pressed(Pads.CIRCLE) && pointInside(PANEL_W*2) && !maskActive ? UI.btns.rightGreen : UI.btns.rightGrey).draw(1210 - cameraX, 243);
            
            UI.maskBtn.draw(10, 470); UI.camBtn.draw(320, 470); 
            UI.battery.draw(25, 28); font.print(130, 40, "100%", WHITE);
            font.print(510, 20, "Night 1", WHITE);
            font.print(540, 45, (hour === 12 ? "12" : hour) + " AM", WHITE);
            font.scale = 0.5; font.print(35, 18, "flashlight", WHITE); font.scale = 1.0;

            if(pad.justPressed(Pads.CROSS)) {
                maskActive = !maskActive;
                if(maskActive) { maskAnimOn.index = 0; sfxMaskOpen.play(); sfxBreath.play(); } 
                else { maskAnimOff.index = 0; sfxMaskExit.play(); }
            }
            if(maskActive) {
                if(maskAnimOn.index < 9) { maskAnimOn.update(); maskAnimOn.draw(0,0); }
                else { 
                    breathTick += 0.08; 
                    let breathY = Math.sin(breathTick) * 5; 
                    maskStaticImg.draw(0, breathY, 640*1.4, 512*1.43); 
                }
            } else if(maskAnimOff.index < 9) { maskAnimOff.update(); maskAnimOff.draw(0,0); }
            if(pad.justPressed(Pads.TRIANGLE) && !maskActive) { gameState = 1; animUp.index = 0; sfxCamOpen.play(); }
        }

        if (gameState === 1) { animUp.update(); animUp.draw(0,0); if(animUp.index >= 10) gameState = 2; }
        if (gameState === 3) { animDown.update(); animDown.draw(0,0); if(animDown.index >= 10) gameState = 0; }

        if (gameState === 2) {
            const light = pad.pressed(Pads.CIRCLE);
            if(camIndex < 6) {
                let img = light ? camsL[camIndex] : camsD[camIndex];
                if(camIndex === 0 && TC_ROUTE[TC_idx] === 0 && light) img = TC_cam1_light;
                if(camIndex === 1 && TB_ROUTE[TB_idx] === 1 && light) img = TB_cam2_light;
                if(camIndex === 2 && TB_ROUTE[TB_idx] === 2 && light) img = TB_cam3_light;
                if(camIndex === 3) {
                    if(light) { if(TB_ROUTE[TB_idx] === 3) img = TB_cam4_light; else if(TC_ROUTE[TC_idx] === 3) img = TC_cam4_light; } 
                    else if(TB_ROUTE[TB_idx] === 3) img = TB_cam4_dark;
                }
                if(camIndex === 4 && TC_ROUTE[TC_idx] === 4 && light) img = TC_cam5_light;
                if(camIndex === 5 && TB_ROUTE[TB_idx] === 5 && light) img = TB_cam6_light; 
                img.draw(0,0);
            } else {
                pOff[camIndex] += 1.5 * pDir[camIndex];
                if(pOff[camIndex] >= 400 || pOff[camIndex] <= 0) pDir[camIndex] *= -1;
                let set;
                if(camIndex === 6) {
                    if (TC_ROUTE[TC_idx] === 6) set = light ? panAssets[7].tc_l : panAssets[7].tc_d;
                    else set = light ? panAssets[7].l : panAssets[7].d;
                } else if(camIndex === 7) set = light ? panAssets[8].l : panAssets[8].d; 
                else if(camIndex === 8) {
                    if (TB_idx === 0 && TC_idx === 0 && TF_idx === 0) set = light ? panAssets[9].tb_l : panAssets[9].tb_d; 
                    else if (TB_idx > 0 && TC_idx === 0 && TF_idx === 0) set = light ? panAssets[9].tf_tc_l : panAssets[9].tf_tc_d; 
                    else if (TB_idx > 0 && TC_idx > 0 && TF_idx === 0) set = light ? panAssets[9].tf_l : panAssets[9].tf_d; 
                    else set = panAssets[9].d; 
                } else if(camIndex === 9) {
                    if (TF_ROUTE[TF_idx] === 9 && light) set = panAssets[10].tf_l;
                    else set = light ? panAssets[10].l : panAssets[10].d;
                } else set = light ? panAssets[camIndex+1].l : panAssets[camIndex+1].d;
                if (set && set[0]) { set[0].draw(-pOff[camIndex], 0); set[1].draw(set[0].width - pOff[camIndex], 0); }
            }
            
            staticAnim.update(); staticAnim.draw(0,0); UI.map.draw(0,0);
            UI.camSelect.draw(camsHUD[camIndex].x, camsHUD[camIndex].y);
            font.scale = 0.48; 
            for (let i = 0; i < camsHUD.length; i++) {
                let camNum = (i + 1) < 10 ? "0" + (i + 1) : (i + 1);
                let bx = camsHUD[i].x + 6; let by = camsHUD[i].y + 3.5;
                font.print(bx, by, "CAM"); font.print(bx + 1, by, "CAM");
                let ny = camsHUD[i].y + 12; font.print(bx, ny + 1.5 ,camNum); font.print(bx + 1, ny + 1.5 ,camNum);
            }
            
            font.scale = 1.0; 
            if(showRec) UI.rec.draw(35, 80);
            UI.battery.draw(25, 28); font.print(130, 40, "100%", WHITE);
            UI.camBtn.draw(320, 470);
            font.print(510, 20, "Night 1", WHITE);
            font.print(540, 45, (hour === 12 ? "12" : hour) + " AM", WHITE);
            font.scale = 0.5; font.print(35, 18, "flashlight", WHITE); font.scale = 1.0;
            font.print(350, 200, camNames[camIndex], WHITE); 

            // --- LÓGICA DE LA CAJA DE MÚSICA CAM 11 ---
            if(camIndex === 10) { 
                let isWinding = pad.pressed(Pads.CROSS);
                if (isWinding) { musicBoxTimer += 6; if(musicBoxTimer > 2000) musicBoxTimer = 2000; }
                
                // Dibujar el botón (Gris si no presiona, Verde si presiona)
                let btnImg = isWinding ? UI.windUpGreen : UI.windUpGrey;
                btnImg.draw(200, 360);
                
                let textColor = isWinding ? GREEN : WHITE;
                font.print(220, 360, "Wind Up", textColor);
                font.print(200, 385, "Music Box", textColor);
                
                // "click & hold" abajo
                font.scale = 0.5;
                font.print(250, 415, "click & hold", textColor);
                font.scale = 1.0;
            }

            let m = nav[camIndex];
            if(pad.justPressed(Pads.UP) && m.U!=-1) { camIndex=m.U; camMoveSfx.play(); }
            if(pad.justPressed(Pads.DOWN) && m.D!=-1) { camIndex=m.D; camMoveSfx.play(); }
            if(pad.justPressed(Pads.LEFT) && m.L!=-1) { camIndex=m.L; camMoveSfx.play(); }
            if(pad.justPressed(Pads.RIGHT) && m.R!=-1) { camIndex=m.R; camMoveSfx.play(); }
            if(pad.justPressed(Pads.TRIANGLE)) { gameState = 3; animDown.index = 0; sfxCamExit.play(); }
        }

        if (showDebug) {
            font.scale = 0.6;
            let locTC = TC_inOffice ? "OFFICE" : (TC_idx === 0 ? "STAGE" : (TC_ROUTE[TC_idx] === 99 ? "hallway" : camNames[TC_ROUTE[TC_idx]]));
            font.print(10, 140, "TC: " + locTC + " LVL: " + TC_level);
            let locTF = (TF_idx === 0 ? "STAGE" : (TF_ROUTE[TF_idx] === 99 ? "hallway" : (TF_ROUTE[TF_idx] === 98 ? "Hall-Far" : camNames[TF_ROUTE[TF_idx]])));
            font.print(10, 155, "TF: " + locTF + " LVL: " + TF_level);
            let locTB = TB_inOffice ? "OFFICE" : (TB_idx === 0 ? "STAGE" : camNames[TB_ROUTE[TB_idx]]);
            font.print(10, 170, "TB: " + locTB + " LVL: " + TB_level);
            font.print(10, 185, "MusicBox: " + musicBoxTimer);
            font.scale = 1.0;
            
        }

    } else {
        Screen.clear(BLACK);
        font.scale = 2.0; font.print(200, 200, gameWin ? "6 AM" : "GAME OVER", gameWin ? GREEN : RED);
        if (pad.justPressed(Pads.START)) { hour = 12; nightTimer = 0; gameWin = false; gameState = 0; TB_idx=0; TC_idx=0; TF_idx=0; TB_inOffice=false; TC_inOffice=false; musicBoxTimer = 2000; }
    }
    Screen.flip();
}