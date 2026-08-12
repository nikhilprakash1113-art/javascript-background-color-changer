const colorCode = document.querySelector(".color-code");
const btnChange = document.querySelector(".btn-change");
const btnCopy = document.querySelector(".btn-copy");
const message = document.querySelector(".message");
const body = document.querySelector("body");

const HexCharacters = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
];
let colorHex;

const handleBtnChange = () => {
  const randomColorGenerator = () => {
    let random = Math.floor(Math.random() * randomNumber.length);
    return randomNumber[random];
  };

  colorHex = `#${randomColorGenerator()}${randomColorGenerator()}${randomColorGenerator()}${randomColorGenerator()}${randomColorGenerator()}${randomColorGenerator()}`;

  body.style.backgroundColor = colorHex;

  colorCode.textContent = colorHex;
};
btnChange.addEventListener("click", handleBtnChange);

btnCopy.addEventListener("click", () => {
  if (colorHex) {
    navigator.clipboard
      .writeText(colorHex)
      .then(() => {
        message.textContent = "Color copied!";
      })
      .catch(() => {
        message.textContent = "Failed to copy";
      });
  } else {
    message.textContent = "Oops No color generated";
  }
});
