function setup() {
  createCanvas(400, 400);
  noStroke(); //removes shape outlines
  angleMode(DEGREES);
  
}
function draw() {
  background(150,100,50);
  
  
  //call the sky function
  sky();
  // call the mountains function
  mountains();
  //call the sun function
  sun();
}
 //A function to draw sky
function sky() {
  fill(0,150,250)
  rect(0,0,400,270)
}

  //A function to draw mountains
function mountains() {
  
  fill(100,200,100)
  quad
  (150, 200, // 左上
  290, 200, // 右上
  350, 400, // 右下
  -70, 400 )// 左下
  fill(100,150,100)
  
  quad
  (290, 200, // 左上
  330, 200, // 右上
  500, 400, // 右下
  350, 400 )// 左下
  
  fill(255);
  triangle(250,100,150,200,290,200);
  
  fill(220);
  triangle(250,100,290,200,330,200);
}



//旋转三角形
  let numTriangles = 9;  // 三角形数量
  let radius = 40;        // 内圆半径（底边所在位置）
  let triHeight = 20;     // 三角形高度
  let triBase = 10;       // 三角形底边长度
  let angle = 0;          // 动态旋转角度
//A function to draw sun
function sun() {
  fill(255,150,50)//rgb
  circle(100,50,60)
  fill(255,120,50)//rgb
  circle(100,50,40)

push()
  translate(100, 50); // 将圆心放在画布中心
  
  for (let i = 0; i < numTriangles; i++) {
    let a = (360 / numTriangles) * i + angle; // 每个三角形的角度
    
    push();
    rotate(a);               // 旋转到该角度
    translate(0, radius);    // 把三角形放到圆周上
    
    fill(255, 150, 100);
    noStroke();
    
    // 画一个朝外的三角形
    triangle(triBase/2, 0, - triBase/2, 0, 0, triHeight);
    pop();
  }
pop()
  angle += 1; // 控制整体旋转速度
}

