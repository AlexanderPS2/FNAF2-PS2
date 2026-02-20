export function loadImage(path, width, height) {
    let img = new Image(path, RAM);
    img.width = width;
    img.height = height;
    return img;
}
