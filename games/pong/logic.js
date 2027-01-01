// tomfoolery
const art = document.getElementById("e")
const draw = art.getContext("2d")
const down = document.getElementById("d")
const up = document.getElementById("u")
const score = document.getElementById("skor")
const start = document.getElementById("start")
// -b is for ball
let xb = 195
let lxb = xb
let yb = 145
let vxb = 1
let vyb = 1
let speed = 10
// -p pong
let yp = 100
let vyp = 1

let skor = 0 // we flex if high
score.textContent = "Score: " + skor
// game togle
let gametoggle = null
// failsafe bug
let fsbug = 0

function startvalues() {
  xb = 195
  yb = 145
  vxb = 1
  vyb = 1
  speed = 10
  yp = 100
  vyp = 1
  
  skor = 0
  score.textContent = "Score: " + skor
}

function paint() {
  // call me mr paint because i paint
  
  draw.clearRect(0, 0, art.width, art.height)
  draw.fillStyle = "#000000"
  draw.fillRect(xb, yb, 10, 10)
  draw.fillRect(50, yp, 15, 100)
}

function think() {
  // call me the mathematician because i do math
  lxb = xb
  xb = xb + vxb*speed
  yb = yb + vyb*speed
  yp = yp + vyp*speed
  if (yb > art.height-10) {
    vyb = -1
    yb = art.height-10
  }
  if (yb < 0) {
    vyb = 1
    yb = 0
  }
  if (xb > art.width-10) {
    vxb = -1
    xb = art.width-10
  }
  if (yp > art.height-100) {
    vyp = 0
    yp = art.height-100
  }
  if (yp < 0) {
    vyp = 0
    yp = 0
  }
  if (lxb > 50 && xb < 50 && fsbug < 10) {
    xb = 55
    fsbug = fsbug+1
  } else if (lxb > 50 && xb < 50 ) {
    fsbug = 0
  }
  if (xb > 50 && xb < 65 && yb > yp && yb < yp+100) {
    vxb = 1
    xb = 65
    speed++
    skor++
    score.textContent = "Score: " + skor
  }
}

function gamestatus(bool) {
  if (bool=true) {
    clearInterval(gametoggle)
    gametoggle = null
    startvalues()
    gametoggle = setInterval(game, 100)
  }
  if (bool=false) {
    clearInterval(gametoggle)
    gametoggle = null
  }
}

function game() {
  // call me gamelogic because i make orders that them follow
  
  think()
  paint()
}

// buttons dictate job
up.addEventListener("click", function () {
  vyp = -1
})
down.addEventListener("click", function() {
  vyp = 1
})
start.addEventListener("click", function () {
  gamestatus(true)
})