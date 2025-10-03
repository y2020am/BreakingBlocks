// Add JavaScript code for your web site here and call it from index.html.
///////////////////////////////////////////////////
// 環境変数の取得

//myCanvasオブジェクトの取得 2D設定
const mycanvas = document.getElementById("myCanvas");
const ctx = mycanvas.getContext("2d");

//画面のサイズの取得
let can_width = mycanvas.width;
let can_height = mycanvas.height;

//////////////////////////////////////////////////
// 関数

// ボールの表示
// (x, y): 座標  r: 半径  col:　色
function draw_ball(x, y, r, col){

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2, false );
    ctx.fillStyle = col;
    ctx.fill();
    ctx.closePath();
}


//パドルの表示
// (x,y): 座標  width, height: 幅 高さ col: 色
function draw_paddle(x, y ,width, height, col) {
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.fillStyle = col;
  ctx.fill();
  ctx.closePath();
}

// 画面のクリア
function clear(){
    ctx.clearRect(0, 0, can_width, can_height);
}


//右矢印、左矢印が押されたときの処理
//押されたとき  e:イベント
function keydown(e) {
  if (e.key === "ArrowRight") { //右矢印
    rightp = true;
  } 
  else if (e.key === "ArrowLeft") { //左矢印
    leftp = true;
  }
}
//離したとき
function keyup(e) {
  if (e.key === "ArrowRight") {
    rightp = false;
  } 
  else if (e.key === "ArrowLeft") {
    leftp = false;
  }
}

//////////////////////////////////////////////////
//////////////////////////////////////////////////
// main

//ボールの位置と単位移動距離
let r = 10          //半径
let x = 240;        //初期位置(x, y)
let y = 140;        //
let col = "green";  //ボールの色
let dy = 1;         //移動距離
let dx = 1;

//パドルのサイズとパドルの描画位置
let p_height = 10;      //パドルのサイズ　高さ
let p_width = 75;       // 横
let p_x = (can_width - p_width) / 2;    //表示位置 x
let p_y = can_height - p_height - 20;   // y
let p_col = "blue";                     //色
let pdx = 2;            //パドルの移動距離

//右矢印、左矢印が押されたか？
let rightp = false;   //始めは押されていない
let leftp = false;    

//右矢印、左矢印が押されたときの処理
//押されたとき  keyDown関数が呼び出される。
//"keydown": キーが押された keydown: 関数keydownの呼び出し false: イベントを親へ
document.addEventListener("keydown", keydown, false);
//離れたとき  keyUp関数が呼び出される。
document.addEventListener("keyup", keyup, false);



//draw_ball(x, y, r, col);  //ボールの描画
//draw_paddle(p_x, p_y, p_width, p_height, p_color );

//関数drawの実行 10msごと
let flag = setInterval(draw, 10);
function draw(){
   
    clear();                    //画面のクリア
    draw_ball(x, y, r, col);    //ボールの描画
    draw_paddle(p_x, p_y, p_width, p_height, p_col );//パドルの表示
    
    //ボールが下の壁または上の壁に到達したら
    if( y + r > can_height || y - r < 0){      
        //clearInterval(flag);      //停止
        dy = -dy;                   //向きを逆にする
    }
    //ボールが右の壁または左の壁に到達したら
    else if( x + r  > can_width ||  x -r < 0){
        dx = -dx;
    }
    

    //パドルが押されたのでパドルを移動
    if (rightp == true) {
      p_x = p_x + pdx;
    } 
    else if (leftp == true) {
      p_x = p_x - pdx;
    }
  
    //ボールの移動
    y = y + dy;                //y方向
    x = x + dx;                //x方向

    //パドルにボールが衝突したとき、ボールを弾く
    if( (p_x <= x  && x <= p_x + p_width) && y + r >= p_y){
      dy = -dy;
    }

}
