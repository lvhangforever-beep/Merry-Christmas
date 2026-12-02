let snowflakes = [];
let ornaments = [];
let bgSparkles = [];
let particles = [];
let bgm;
let musicPlaying = false;

// ⚠️ 注意：请确保这句路径是对的。
// 如果音乐在根目录，请改成 'merry_christmas.mp3'
// 如果音乐在 data 文件夹里，保持 'data/merry_christmas.mp3'
let musicFileName = 'data/merry_christmas.mp3'; 

function preload() {
  // 在页面加载时预加载背景音乐，更流畅
  bgm = loadSound(musicFileName, 
    () => { console.log("音乐加载成功！"); },
    () => { console.warn("音乐加载失败！请检查文件名和路径。即便如此，动画仍会正常运行。"); }
  );
}

function setup() {
  createCanvas(800, 800);
  
  // 初始化雪花
  for (let i = 0; i < 200; i++) {
    snowflakes.push(new Snowflake(random(width), random(height), random(2, 8), random(0.5, 2.5), random(TWO_PI), random(-0.5, 0.5)));
  }
  // 初始化彩球
  ornaments.push(new Ornament(400, 380, color(233, 30, 99)));
  ornaments.push(new Ornament(320, 450, color(244, 67, 54)));
  ornaments.push(new Ornament(490, 480, color(244, 67, 54)));
  ornaments.push(new Ornament(410, 530, color(255, 152, 0)));
  ornaments.push(new Ornament(350, 300, color(255, 152, 0)));
  ornaments.push(new Ornament(280, 540, color(255, 235, 59)));
  ornaments.push(new Ornament(520, 520, color(255, 235, 59)));
  ornaments.push(new Ornament(370, 230, color(0, 188, 212)));
  ornaments.push(new Ornament(450, 350, color(156, 39, 176)));
  ornaments.push(new Ornament(230, 480, color(76, 175, 80)));
  ornaments.push(new Ornament(450, 580, color(0, 150, 136)));
  ornaments.push(new Ornament(580, 560, color(183, 28, 28)));
  
  // 初始化背景光斑
  for (let i = 0; i < 20; i++) {
    bgSparkles.push(new Sparkle(random(100, 700), random(100, 700), random(2, 6), random(TWO_PI)));
  }
}

function draw() {
  background(253, 245, 230); 
  drawBackgroundSparkles();
  noFill();
  stroke(240, 230, 210);
  strokeWeight(40);
  circle(width / 2, height / 2, 650);
  noStroke();
  fill(230, 220, 200, 100);
  ellipse(400, 710, 500, 40);
  drawTrunk();
  drawTree();
  drawFlags();
  drawGarland();
  drawOrnaments();
  drawCandyCanes();
  
  // 两组挂件
  drawGingerbread(310, 410, 0); drawStocking(460, 520, 0); drawBells(390, 330, 0);       
  drawGingerbread(240, 500, 2); drawStocking(540, 450, 3); drawBells(450, 260, 2.5);     
  
  // 驯鹿
  push();
  translate(160, 690);
  scale(0.65);
  drawReindeer(0, 0);
  pop();
  
  // 星光粒子
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
  
  drawSnowflakes();
  drawGifts();
  drawTopper();
  
  // 提示文字 (增加容错，确保变量存在)
  if (!musicPlaying) {
    fill(150, 120, 100);
    textSize(18);
    textAlign(CENTER);
    text("👆 点击画布任意位置，开启背景音乐和星光魔法 ✨", width / 2, height - 30);
  } else {
    fill(150, 120, 100, 100);
    textSize(14);
    textAlign(CENTER);
    text("🎵 音乐播放中...", width / 2, height - 30);
  }
}

function mousePressed() {
  // 防止 p5.sound 未加载或出错
  if (typeof userStartAudio === 'function') {
    userStartAudio();
  }

  // 1. 播放“叮”声测试音频
  try {
    let osc = new p5.Oscillator('sine');
    osc.freq(random(800, 1500)); 
    osc.amp(0.5); 
    osc.start();
    osc.stop(0.3); 
  } catch (e) {
    console.log("Oscillator 播放失败，忽略此提示。");
  }

  // 2. 点击时播放背景音乐
  if (bgm && bgm.isLoaded()) {
    if (!bgm.isPlaying()) {
      bgm.setVolume(0.5);
      bgm.loop(); 
      musicPlaying = true;
    }
  } else {
    console.log("音频文件尚未加载完成或加载失败。");
  }

  // 3. 爆出星光
  for (let i = 0; i < 30; i++) {
    particles.push(new Particle(mouseX, mouseY));
  }

  return false;
}

// ========== 绘图函数和类 ==========
function drawBackgroundSparkles() {
  noStroke();
  for (let s of bgSparkles) {
    let glow = map(sin(frameCount * 0.05 + s.phase), -1, 1, 0.3, 1);
    fill(255, 213, 79, 100 * glow); 
    circle(s.x, s.y, s.size * (1 + glow));
    fill(255, 255, 255); 
    circle(s.x, s.y, s.size * 0.5);
  }
}

function drawTrunk() {
  fill(109, 76, 65); 
  rect(380, 500, 40, 150);
  stroke(80, 50, 40, 100); 
  strokeWeight(2); 
  line(390, 520, 390, 600); 
  line(405, 510, 405, 620); 
  noStroke();
}

function drawTree() {
  fill(46, 125, 50); 
  drawJaggedTreeLayer(400, 330, 500, 550); 
  fill(56, 142, 60); 
  drawJaggedTreeLayer(400, 250, 380, 420); 
  fill(67, 160, 71); 
  drawJaggedTreeLayer(400, 180, 260, 300);
}

function drawJaggedTreeLayer(cx, topY, w, bottomY) { 
  let halfW = w / 2; 
  beginShape(); 
  vertex(cx, topY); 
  let steps = 8; 
  for (let i = 1; i <= steps; i++) { 
    let x = cx + (halfW * i / steps); 
    let y = topY + (bottomY - topY) * (i / steps); 
    if (i % 2 == 0) vertex(x, y + 10); 
    else vertex(x, y - 10); 
  } 
  vertex(cx + halfW, bottomY); 
  vertex(cx - halfW, bottomY); 
  for (let i = steps; i >= 1; i--) { 
    let x = cx - (halfW * i / steps); 
    let y = topY + (bottomY - topY) * (i / steps); 
    if (i % 2 == 0) vertex(x, y + 10); 
    else vertex(x, y - 10); 
  } 
  endShape(CLOSE); 
  
  stroke(0, 100, 0, 80); 
  strokeWeight(2); 
  for(let i=0; i<40; i++) { 
    let randY = random(topY + 10, bottomY - 10); 
    let currentW = map(randY, topY, bottomY, 0, w); 
    let randX = random(cx - currentW/2, cx + currentW/2); 
    line(randX, randY, randX + random(-10, 10), randY + random(5, 15)); 
  } 
  noStroke(); 
  fill(255, 255, 255, 200); 
  noStroke(); 
  for (let i = 1; i <= steps; i++) { 
    let x = cx + (halfW * i / steps); 
    let y = topY + (bottomY - topY) * (i / steps); 
    circle(x, y + 10, random(4, 8)); 
  } 
  for (let i = 1; i <= steps; i++) { 
    let x = cx - (halfW * i / steps); 
    let y = topY + (bottomY - topY) * (i / steps); 
    circle(x, y + 10, random(4, 8)); 
  } 
}

function drawGarland() { 
  fill(255, 213, 79); 
  noStroke(); 
  for (let layer = 0; layer < 3; layer++) { 
    let startY = 220 + layer * 100; 
    let endY = 340 + layer * 100; 
    let w = 240 + layer * 120; 
    for (let x = -w/2; x <= w/2; x += 15) { 
      let y = startY + (endY - startY) * (x + w/2) / w + sin(x * 0.03) * 20; 
      circle(400 + x, y, 6); 
    } 
  } 
}

function drawOrnaments() {
  for (let o of ornaments) {
    let glow = map(sin(frameCount * o.speed + o.phase), -1, 1, 0.4, 1.2);
    stroke(255, 213, 79); strokeWeight(2); line(o.x, o.y - 20, o.x, o.y - 5); noStroke();
    fill(255, 213, 79); rect(o.x - 4, o.y - 8, 8, 5, 2);
    
    fill(red(o.c), green(o.c), blue(o.c), 60 * glow); circle(o.x, o.y, 22 + 15 * glow);
    fill(o.c); circle(o.x, o.y, 22);
    fill(255, 255, 255, 150 * glow); ellipse(o.x - 4, o.y - 4, 6 + 2 * glow, 6 + 2 * glow);
  }
}

function drawCandyCanes() { 
  let canes = [[450, 320], [300, 500], [480, 580]]; 
  for (let c of canes) { 
    push(); translate(c[0], c[1]); 
    stroke(255); strokeWeight(8); noFill(); 
    arc(0, 0, 20, 20, PI, TWO_PI); line(0, 0, 0, 20); 
    stroke(244, 67, 54); strokeWeight(3); 
    for(let i=0; i<4; i++) line(0, i*5, 0, i*5+2); 
    strokeWeight(4); point(10, 0); point(-10, 0); 
    pop(); 
  } 
}

function drawTopper() { 
  let glow = map(sin(frameCount * 0.05), -1, 1, 0.5, 1.2); 
  fill(255, 193, 7, 50 * glow); circle(400, 100, 70 * glow); 
  fill(255, 193, 7); drawStar(400, 100, 35, 15, 5); 
  fill(211, 47, 47); 
  triangle(400, 140, 360, 110, 360, 150); triangle(400, 140, 440, 110, 440, 150); 
  ellipse(400, 140, 20, 15); 
}

function drawStar(x, y, radius1, radius2, npoints) { 
  let angle = TWO_PI / npoints; let halfAngle = angle / 2.0; 
  beginShape(); 
  for (let a = -PI / 2; a < TWO_PI - PI / 2; a += angle) { 
    let sx = x + cos(a) * radius2; let sy = y + sin(a) * radius2; 
    vertex(sx, sy); 
    sx = x + cos(a + halfAngle) * radius1; sy = y + sin(a + halfAngle) * radius1; 
    vertex(sx, sy); 
  } 
  endShape(CLOSE); 
}

function drawGifts() { 
  let gifts = [ 
    [220, 620, 80, 70, 141, 110, 99, 255, 193, 7], [280, 630, 70, 60, 211, 47, 47, 255, 152, 0], 
    [330, 610, 110, 80, 255, 152, 0, 229, 57, 53], [430, 590, 90, 100, 76, 175, 80, 244, 67, 54], 
    [510, 620, 100, 70, 103, 58, 183, 139, 195, 74] 
  ]; 
  for (let g of gifts) { 
    fill(0, 0, 0, 30); rect(g[0] + 5, g[1] + 5, g[2], g[3], 5); 
    fill(g[4], g[5], g[6]); rect(g[0], g[1], g[2], g[3], 5); 
    fill(g[7], g[8], g[9]); 
    rect(g[0] + g[2]/2 - 10, g[1], 20, g[3]); rect(g[0], g[1] + g[3]/2 - 10, g[2], 20); 
    ellipse(g[0] + g[2]/2 - 10, g[1], 20, 15); ellipse(g[0] + g[2]/2 + 10, g[1], 20, 15); 
    fill(255, 255, 255, 100); ellipse(g[0] + g[2]/2, g[1], 10, 8); 
  } 
}

function drawFlags() { 
  stroke(200, 200, 200); strokeWeight(1.5); noFill(); 
  beginShape(); for(let i=0; i<6; i++) { let x = 150 + i * 40; let y = 200 + sin(i * 0.5) * 30; vertex(x + 15, y); } endShape(); 
  noStroke(); 
  for (let i = 0; i < 6; i++) { 
    let x = 150 + i * 40; let y = 200 + sin(i * 0.5) * 30; 
    fill(i % 2 == 0 ? color(211, 47, 47) : color(255, 255, 255)); 
    triangle(x, y, x + 30, y, x + 15, y + 25); 
  } 
  stroke(200, 200, 200); 
  beginShape(); for(let i=0; i<6; i++) { let x = 620 - i * 40; let y = 200 + sin(i * 0.5) * 30; vertex(x - 15, y); } endShape(); 
  noStroke(); 
  for (let i = 0; i < 6; i++) { 
    let x = 620 - i * 40; let y = 200 + sin(i * 0.5) * 30; 
    fill(i % 2 == 0 ? color(56, 142, 60) : color(255, 255, 255)); 
    triangle(x, y, x - 30, y, x - 15, y + 25); 
  } 
}

function drawSnowflakes() { 
  for (let f of snowflakes) { 
    push(); translate(f.x, f.y); rotate(f.angle); 
    stroke(255, 255, 255, 200); strokeWeight(2); 
    for (let i = 0; i < 6; i++) { 
      line(0, 0, 0, f.size); 
      line(0, f.size * 0.6, f.size * 0.3, f.size * 0.8); 
      line(0, f.size * 0.6, -f.size * 0.3, f.size * 0.8); 
      rotate(PI / 3); 
    } 
    pop(); 
    f.y += f.speed; f.x += f.drift + sin(frameCount * 0.02 + f.angle) * 0.3; f.angle += 0.01; 
    if (f.y > height + 20) { f.y = random(-50, -10); f.x = random(0, width); } 
    if (f.x > width + 20) f.x = -20; if (f.x < -20) f.x = width + 20; 
  } 
  noStroke(); 
}

function drawGingerbread(x, y, offset) { 
  push(); translate(x, y); rotate(sin(frameCount * 0.03 + offset) * 0.1); 
  stroke(255, 213, 79); strokeWeight(2); line(0, -20, 0, -35); 
  fill(210, 140, 90); noStroke(); ellipse(0, 0, 30, 35); circle(0, -20, 22); 
  stroke(210, 140, 90); strokeWeight(8); line(-10, -5, -20, 10); line(10, -5, 20, 10); line(-8, 15, -12, 30); line(8, 15, 12, 30); 
  noStroke(); fill(50); circle(-5, -22, 3); circle(5, -22, 3); 
  noFill(); stroke(50); strokeWeight(1.5); arc(0, -18, 8, 6, 0.1, PI - 0.1); 
  fill(244, 67, 54); noStroke(); triangle(0, -10, -6, -15, -6, -5); triangle(0, -10, 6, -15, 6, -5); 
  fill(76, 175, 80); circle(0, -2, 5); fill(244, 67, 54); circle(0, 8, 5); 
  pop(); 
}

function drawStocking(x, y, offset) { 
  push(); translate(x, y); rotate(sin(frameCount * 0.04 + offset) * 0.1); 
  stroke(255, 213, 79); strokeWeight(2); line(0, -25, 0, -40); 
  fill(76, 175, 80); noStroke(); rect(-12, -20, 24, 30, 5); ellipse(5, 10, 30, 20); rect(-12, 0, 20, 10); 
  fill(255); rect(-15, -25, 30, 12, 5); ellipse(15, 10, 10, 15); ellipse(-10, 12, 10, 10); 
  fill(244, 67, 54); circle(-5, -5, 5); circle(5, 0, 5); 
  pop(); 
}

function drawBells(x, y, offset) { 
  push(); translate(x, y); rotate(sin(frameCount * 0.05 + offset) * 0.15); 
  stroke(255, 213, 79); strokeWeight(2); line(0, -15, 0, -35); 
  fill(255, 193, 7); noStroke(); arc(-8, 5, 20, 25, PI, TWO_PI); rect(-18, 5, 20, 4, 2); arc(8, 5, 20, 25, PI, TWO_PI); rect(-2, 5, 20, 4, 2); 
  fill(200, 100, 0); circle(-8, 10, 5); circle(8, 10, 5); 
  fill(76, 175, 80); ellipse(-5, -5, 15, 8); ellipse(5, -5, 15, 8); 
  fill(244, 67, 54); circle(0, -8, 8); circle(-10, -3, 6); circle(10, -3, 6); 
  fill(244, 67, 54); triangle(0, -5, -10, -15, -5, -2); triangle(0, -5, 10, -15, 5, -2); circle(0, -5, 5); 
  pop(); 
}

function drawReindeer(cx, cy) { 
  push(); translate(cx, cy); 
  let breathe = sin(frameCount * 0.05) * 2; 
  strokeWeight(12); stroke(120, 80, 60); line(-30, 30, -40, 80); line(-40, 80, -50, 100); line(30, 30, 40, 80); line(40, 80, 30, 100); 
  noFill(); strokeWeight(15); stroke(255, 0, 0); line(-50, 100, -55, 120); 
  stroke(255); line(-50, 100, -52, 108); 
  stroke(255, 0, 0); line(30, 100, 25, 120); 
  stroke(255); line(30, 100, 28, 108); 
  noStroke(); fill(220, 50, 50); ellipse(0, 10 + breathe, 100, 110); 
  fill(255); circle(-20, -10 + breathe, 8); circle(20, 10 + breathe, 6); circle(0, 30 + breathe, 5); 
  fill(220, 50, 50); ellipse(0, -40 + breathe, 80, 30); 
  let wind = sin(frameCount * 0.03) * 20; 
  beginShape(); vertex(-30, -40 + breathe); bezierVertex(-80, -30 + breathe, -120 + wind, -60 + breathe, -140 + wind, -20 + breathe); vertex(-120 + wind, 0 + breathe); bezierVertex(-100 + wind, -30 + breathe, -60, -10 + breathe, -30, -20 + breathe); endShape(CLOSE); 
  fill(180, 120, 90); ellipse(0, -80 + breathe, 80, 70); ellipse(-40, -100 + breathe, 20, 35); ellipse(40, -100 + breathe, 20, 35); 
  stroke(120, 80, 60); strokeWeight(6); noFill(); bezier(-20, -110 + breathe, -40, -150, -60, -160, -50, -180); line(-40, -140, -60, -140); bezier(20, -110 + breathe, 40, -150, 60, -160, 50, -180); line(40, -140, 60, -140); 
  stroke(60, 30, 20); strokeWeight(3); arc(-15, -85 + breathe, 15, 10, PI, TWO_PI); arc(15, -85 + breathe, 15, 10, PI, TWO_PI); 
  noFill(); arc(0, -70 + breathe, 20, 15, 0.2, PI - 0.2); 
  noStroke(); let noseGlow = map(sin(frameCount * 0.08), -1, 1, 0.8, 1.2); 
  fill(255, 0, 0, 100 * noseGlow); circle(0, -75 + breathe, 35 * noseGlow); 
  fill(255, 0, 0); circle(0, -75 + breathe, 25); 
  fill(255, 255, 255, 150); circle(-5, -80 + breathe, 6); 
  pop(); 
}

class Snowflake {
  constructor(x, y, size, speed, angle, drift) {
    this.x = x; this.y = y; this.size = size; this.speed = speed; this.angle = angle; this.drift = drift;
  }
}

class Ornament {
  constructor(x, y, c) {
    this.x = x; this.y = y; this.c = c;
    this.phase = random(TWO_PI);
    this.speed = random(0.02, 0.06);
  }
}

class Sparkle {
  constructor(x, y, size, phase) {
    this.x = x; this.y = y; this.size = size; this.phase = phase;
  }
}

class Particle {
  constructor(startX, startY) {
    this.x = startX; this.y = startY;
    let angle = random(TWO_PI);
    let speed = random(1, 6);
    this.vx = cos(angle) * speed;
    this.vy = sin(angle) * speed;
    this.alpha = 255;
    this.c = color(random(200, 255), random(150, 255), random(50, 255)); 
    this.size = random(2, 6);
  }
  
  update() {
    this.x += this.vx; this.y += this.vy;
    this.vy += 0.1; this.vx *= 0.98; this.alpha -= 5; 
  }
  
  show() {
    noStroke();
    fill(red(this.c), green(this.c), blue(this.c), this.alpha);
    circle(this.x, this.y, this.size);
    fill(red(this.c), green(this.c), blue(this.c), this.alpha * 0.3);
    circle(this.x, this.y, this.size * 3);
  }
  
  finished() {
    return this.alpha <= 0;
  }
}
