const gameBoard = document.querySelector("#gameBoard");
const ctx = gameBoard.getContext("2d");
const scoreText = document.querySelector("#scoreText");
const resetBtn = document.querySelector("#resetBtn");
const startBtn = document.querySelector("#startBtn");
const gameWidth = gameBoard.width;
const gameHeight = gameBoard.height;
const boardBg = "white";
const snakeColor = "lightgreen";
const snakeBorder = "red";
const foodColor = "red";
const unitSize = 25;    
let running = false;
let xVelocity = unitSize;
let yVelocity = 0;
let foodx;
let foody;
let score = 0;
let snakeBody = 
[
  {x:unitSize * 4, y:0},
  {x:unitSize * 3, y:0},
  {x:unitSize * 2, y:0},
  {x:unitSize, y:0},
  {x:0, y:0}
];
window.addEventListener("keydown", changeDirection);
resetBtn.addEventListener("click", resetGame);
startBtn.addEventListener("click", gameStart);

// gameStart();

function gameStart()
{
  running = true;
  scoreText.textContent = score;
  createFood();
  drawFood();
  nextTick();
  // gameStart();
};
function nextTick()
{
  if(running){
    setTimeout(() => {
      clearBoard();
      drawFood();
      moveSnake();
      drawSnake();
      checkGameOver();
      nextTick();
    }, 75);
  }
  else{
    displayGameOver();
  }
};
function clearBoard(){
  ctx.fillStyle = boardBg;
  ctx.fillRect(0, 0, gameWidth, gameHeight);
};  
function createFood()
{
  function randomFood(min, max){
    const randNum = Math.round((Math.random() * (max - min) + min) / unitSize) * unitSize;
    return randNum;
  }
  foodx = randomFood(0, gameWidth - unitSize);
  foody = randomFood(0, gameWidth - unitSize);

};
function drawFood()
{
  ctx.fillStyle = foodColor;
  ctx.fillRect(foodx, foody, unitSize, unitSize);
};
function moveSnake()
{
  const head = 
  {x:snakeBody[0].x + xVelocity,
   y:snakeBody[0].y + yVelocity};

   snakeBody.unshift(head);

   if(snakeBody[0].x == foodx && snakeBody[0].y == foody)
    {
      score+=1;
      scoreText.textContent = score;
      createFood();
    }
    else
    {
      snakeBody.pop();
    }
}
function drawSnake()
{
  ctx.fillStyle = snakeColor;
  ctx.strokeStyle = snakeBorder;
  snakeBody.forEach(snakePart => {
    ctx.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
    ctx.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);
  })
};
function changeDirection(event)
{
   const keyPressed = event.keyCode;
  //  console.log("Hello");
   console.log(keyPressed);
   const up = 38;
   const down= 40;
   const left = 37;
   const right = 39;

   const goingUp = (yVelocity == -unitSize);
   const goingDown = (yVelocity == unitSize);
   const goingRight = (xVelocity == unitSize);
   const goingLeft = (xVelocity == -unitSize);

   switch(true)
   {
      case(keyPressed == left && !goingRight):
        xVelocity = -unitSize;
        yVelocity = 0;
        break;
      case(keyPressed == right && !goingLeft):
        xVelocity = unitSize;
        yVelocity = 0;
        break;
      case(keyPressed == up && !goingDown):
        xVelocity = 0;
        yVelocity = -unitSize;
        break;
      case(keyPressed == down && !goingUp):
        xVelocity = 0;
        yVelocity = unitSize;
        break;
   }
}
function checkGameOver()
{
  switch(true)
  {
     case (snakeBody[0].x < 0):
      running = false;
      break;
     case (snakeBody[0].x >= gameWidth):
      running = false;
      break;
     case (snakeBody[0].y < 0):
      running = false;
      break;
     case (snakeBody[0].y >= gameHeight):
      running = false;
      break;
  }
  for(let i = 1; i < snakeBody.length; i++)
  {
     if(snakeBody[i].x == snakeBody[0].x && snakeBody[i].y == snakeBody[0].y)
      
        running = false;
      
}
};
function displayGameOver()
{
  ctx.font = "50px MV Boli";
  ctx.fillStyle = "Green";
  ctx.textAlign = "center";
  ctx.fillText("I Love You 😘", gameWidth / 2, gameHeight / 2);
  running = false;
};
function resetGame()
{
  score = 0;
  xVelocity = unitSize;
  yVelocity = 0;
  snakeBody =
  [
  {x:unitSize * 4, y:0},
  {x:unitSize * 3, y:0},
  {x:unitSize * 2, y:0},
  {x:unitSize, y:0},
  {x:0, y:0}
  ];
  gameStart();
}