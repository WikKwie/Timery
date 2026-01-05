const timerKlasowyOutput = document.querySelector('#timer-klasowy');
const timerDomknieciowyOutput = document.querySelector('#timer-domknieciowy');

class TimerKlasowy {
  constructor(place) {
    this.sekundy = 0;
    this.place = place;
  }
  tick() {
    this.sekundy = this.sekundy + 1;
    this.place.innerHTML = 'Licznik (Klasa): ' + this.sekundy;
  }
  start() {
    this.interval = setInterval(() => {
      this.tick();
    }, 1000);
  }
}
const timer1 = new TimerKlasowy(timerKlasowyOutput);
timer1.start();

function stworzTimerDomknieciowy(element) {
  let sekundy = 0;

  function tick() {
    sekundy = sekundy + 1;
    element.innerHTML = 'Licznik (Domknięcie): ' + sekundy;
  }

  setInterval(tick, 1000);
}

stworzTimerDomknieciowy(timerDomknieciowyOutput);
