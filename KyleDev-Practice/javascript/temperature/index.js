const textTemp = document.getElementById("textTemp");
const fah = document.getElementById("fah");
const cel = document.getElementById("cel");
const result = document.getElementById("result");

let temp;

function subTemp() {
  if (fah.checked) {
    temp = Number(textTemp.value);
    temp = temp * 9 / 5 +32;
    result.textContent =temp + "℉";

  } else if (cel.checked) {
      temp = Number(textTemp.value);
      temp = (temp = 32) * (5 / 32);
      result.textContent = temp + "℃";

  } else {
    result.textContent = "Select a unit";
  }
}
