let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // H = Ryuga, T = Rago
let count = 0;

// Image URLs
const H_IMAGE =
  "https://i.pinimg.com/736x/9c/a4/e5/9ca4e5decef855a8c402ab8d84d76283.jpg";
const T_IMAGE =
  "https://static.wikia.nocookie.net/beyblade/images/b/bc/FE399732-3926-41B4-BF01-095FC611A374.jpeg/revision/latest?cb=20200519230859";

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerHTML = `<img src="${H_IMAGE}" class="icon" />`;
      box.dataset.player = "H";
      turnO = false;
    } else {
      box.innerHTML = `<img src="${T_IMAGE}" class="icon" />`;
      box.dataset.player = "T";
      turnO = true;
    }

    box.disabled = true;
    count++;

    let isWinner = checkWinner();
    if (count === 9 && !isWinner) gameDraw();
  });
});

const gameDraw = () => {
  msg.innerText = "Game was a Draw.";
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  boxes.forEach((box) => (box.disabled = true));
};

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerHTML = "";
    box.dataset.player = "";
  });
};

const showWinner = (winner) => {
  msg.innerText = winner === "H" ? "Ryuga win" : "Rago win";
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let p1 = boxes[pattern[0]].dataset.player;
    let p2 = boxes[pattern[1]].dataset.player;
    let p3 = boxes[pattern[2]].dataset.player;

    if (p1 && p1 === p2 && p2 === p3) {
      showWinner(p1);
      return true;
    }
  }
  return false;
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
