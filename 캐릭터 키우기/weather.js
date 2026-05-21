// ============================================
// 날씨 API 모듈 (담당: 정유린)
// ============================================
// 사용법:
//   - setup()에서 loadWeather() 한 번 호출
//   - 다른 곳에서 weatherCondition 변수로 현재 날씨 확인
//   - 값: 'clear' | 'clouds' | 'rain' | 'snow'
// ============================================

const WEATHER_API_KEY = 'c337280e4796a80cf040594eced72498';
const WEATHER_CITY = 'Seoul';

// 다른 파일에서 읽을 전역 변수
let weatherCondition = 'clear';
let weatherTemp = 20;
let weatherLoaded = false;

// 날씨 데이터 받아오기
function loadWeather() {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${WEATHER_CITY}&appid=${WEATHER_API_KEY}&units=metric`;
  
  loadJSON(url, (data) => {
    const main = data.weather[0].main.toLowerCase();
    
    // 게임에서 쓸 4가지로 단순화
    if (main === 'clear') {
      weatherCondition = 'clear';
    } else if (main === 'rain' || main === 'drizzle' || main === 'thunderstorm') {
      weatherCondition = 'rain';
    } else if (main === 'snow') {
      weatherCondition = 'snow';
    } else {
      weatherCondition = 'clouds'; // Clouds, Mist, Fog 등은 다 흐림 처리
    }
    
    weatherTemp = data.main.temp;
    weatherLoaded = true;
    console.log('[weather] 로드됨:', weatherCondition, weatherTemp + '°C');
  });
}

// 창문 그리기 (정유현이 호출해서 사용)
function drawWindow(x, y, w, h) {
  push();
  
  // 클립 영역 설정: 이 사각형 밖에는 아무것도 안 그려짐
  clip(() => rect(x, y, w, h));
  
  noStroke();
  
  // 날씨별 하늘 색
  if (weatherCondition === 'clear') {
    fill(135, 206, 235);
  } else if (weatherCondition === 'clouds') {
    fill(180, 180, 190);
  } else if (weatherCondition === 'rain') {
    fill(100, 110, 130);
  } else if (weatherCondition === 'snow') {
    fill(220, 225, 230);
  }
  rect(x, y, w, h);
  
  // 날씨별 효과 (이제 창문 밖으로 안 나감)
  if (weatherCondition === 'rain') {
    drawRain(x, y, w, h);
  } else if (weatherCondition === 'snow') {
    drawSnow(x, y, w, h);
  } else if (weatherCondition === 'clouds') {
    drawClouds(x, y, w, h);
  }
  
  pop();
  
  // 창틀은 클립 영역 밖에 그려야 해서 push/pop 밖으로 분리
  push();
  noFill();
  stroke(80);
  strokeWeight(4);
  rect(x, y, w, h);
  pop();
}

// 비 효과
function drawRain(x, y, w, h) {
  stroke(200, 220, 255, 180);
  strokeWeight(1.5);
  for (let i = 0; i < 30; i++) {
    let rx = x + (frameCount * 2 + i * 37) % w;
    let ry = y + (frameCount * 8 + i * 53) % h;
    line(rx, ry, rx - 3, ry + 10);
  }
}

// 눈 효과
function drawSnow(x, y, w, h) {
  noStroke();
  fill(255);
  for (let i = 0; i < 25; i++) {
    let sx = x + (i * 47 + sin(frameCount * 0.02 + i) * 20) % w;
    let sy = y + (frameCount * 1.5 + i * 31) % h;
    circle(sx, sy, 4);
  }
}

// 구름 효과
function drawClouds(x, y, w, h) {
  noStroke();
  fill(255, 255, 255, 150);
for (let i = 0; i < 4; i++) {
  let cx = x + (frameCount * 0.3 + i * 90) % (w + 80) - 40;
  let cy = y + 20 + i * 12;
  ellipse(cx, cy, 80, 35);
}
}