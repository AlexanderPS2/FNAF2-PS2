export class Animation {
    constructor(image, frameWidth, frameHeight, totalFrames, speed, loop) {
        this.image = image;
        this.frameWidth = frameWidth;
        this.frameHeight = frameHeight;
        this.totalFrames = totalFrames;
        this.speed = speed;
        this.loop = loop;
        this.scale = 1;
        this.flip = false;

        this.currentFrame = 0;
        this.elapsedTime = 0;
    }

    update(deltaTime) {
        this.elapsedTime += deltaTime;

        if (this.elapsedTime > this.speed) {
            if (this.loop) {
                this.currentFrame = (this.currentFrame + 1) % this.totalFrames;
            } else {
                if (this.currentFrame < this.totalFrames - 1) {
                    this.currentFrame++;
                }
            }
            this.elapsedTime = 0;
        }
    }

    draw(x, y) {
        this.image.startx = this.currentFrame * this.frameWidth;
        this.image.starty = 0;
        
        this.image.endx = this.currentFrame * this.frameWidth + this.frameWidth;
        this.image.endy = this.frameHeight;
        
        this.image.width = this.flip ? - this.frameWidth * this.scale : this.frameWidth * this.scale;
        this.image.height = this.frameHeight * this.scale;
        
        this.image.draw(this.flip ? x + this.frameWidth * this.scale : x, y);
        
    }
}
export class ImageAnimation {

    constructor(frames, speed, loop) {
        this.frames = frames;
        this.speed = speed;
        this.loop = loop;

        this.index = 0;
        this.lastTime = 0;

        this.timer = Timer.new();
        Timer.setTime(this.timer, 0);

        this.scale = 1;   // <<🔥 escala por defecto
    }

    update() {
        const now = Timer.getTime(this.timer);

        if (now - this.lastTime >= this.speed) {
            this.lastTime = now;

            if (this.loop)
                this.index = (this.index + 1) % this.frames.length;
            else if (this.index < this.frames.length - 1)
                this.index++;
        }
    }

    draw(x, y) {
        const img = this.frames[this.index];

        const w = img.width;
        const h = img.height;

        img.width  = w * this.scale;
        img.height = h * this.scale;

        img.draw(x, y);

        img.width  = w;
        img.height = h;
    }
}
