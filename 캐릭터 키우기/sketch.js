function setup() {
  createCanvas(windowWidth, windowHeight);
  loadWeather();  // ← weather.js의 함수를 "호출"
}

function draw() {
  background(240);
  drawWindow(230, 170, 300, 220);  // ← weather.js의 함수를 "호출"
  
  fill(0);
  text(`날씨: ${weatherCondition}`, 100, 360);
}