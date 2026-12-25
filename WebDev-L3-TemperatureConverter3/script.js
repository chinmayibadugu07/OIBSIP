function convert() {
  let t = parseFloat(document.getElementById("temp").value);
  let u = document.getElementById("unit").value;
  let c, f, k;

  if (u === "C") {
    c = t;
    f = c * 9 / 5 + 32;
    k = c + 273.15;
  }
  if (u === "F") {
    f = t;
    c = (f - 32) * 5 / 9;
    k = c + 273.15;
  }
  if (u === "K") {
    k = t;
    c = k - 273.15;
    f = c * 9 / 5 + 32;
  }

  document.getElementById("result").innerHTML =
    c.toFixed(2) + " °C<br>" +
    f.toFixed(2) + " °F<br>" +
    k.toFixed(2) + " K";
}