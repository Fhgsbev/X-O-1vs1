function showWinLine(line){
  const cells = document.querySelectorAll(".cell");

  const first = cells[line[0]];
  const last = cells[line[2]];

  const x1 = first.offsetLeft + first.offsetWidth / 2;
  const y1 = first.offsetTop + first.offsetHeight / 2;

  const x2 = last.offsetLeft + last.offsetWidth / 2;
  const y2 = last.offsetTop + last.offsetHeight / 2;

  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y2 - y1, x2 - x1);

  winline.style.display = "block";
  winline.style.width = length + "px";
  winline.style.left = x1 + "px";
  winline.style.top = y1 + "px";
  winline.style.transform = `rotate(${angle}rad)`;
}