/**
 * ui.js
 * Связка интерфейса, расчётов и анимации.
 *
 * Ответственности:
 * - обработка ввода (расстояние, скорость, масштаб времени);
 * - запуск / пауза / сброс маршрута;
 * - отображение прогресса, пройденного расстояния и виртуального времени;
 * - анимации обратного отсчёта и завершения (конфетти).
 */

window.addEventListener('DOMContentLoaded', () => {
  // Элементы формы
  const distanceInput = document.getElementById('distance-input');
  const speedInput = document.getElementById('speed-input');
  const distanceError = document.getElementById('distance-error');
  const speedError = document.getElementById('speed-error');
  const computedTimeEl = document.getElementById('computed-time');
  const timeScaleInput = document.getElementById('time-scale-input');
  const timeScaleValueEl = document.getElementById('time-scale-value');

  const startBtn = document.getElementById('start-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const resetBtn = document.getElementById('reset-btn');

  // Статистика / прогресс
  const distanceProgressEl = document.getElementById('distance-progress');
  const timeProgressEl = document.getElementById('time-progress');
  const percentProgressEl = document.getElementById('percent-progress');
  const progressFill = document.getElementById('progress-fill');

  // SVG / анимация
  const svg = document.getElementById('route-svg');
  const routePath = document.getElementById('route-base');
  const routeTrail = document.getElementById('route-trail');
  const car = document.getElementById('car');
  const cameraGroup = document.getElementById('camera-group');

  // Countdown / confetti
  const countdownEl = document.getElementById('countdown');
  const countdownNumberEl = document.getElementById('countdown-number');
  const confettiLayer = document.getElementById('confetti-layer');

  // Масштабы времени, соответствующие значениям слайдера 0..5
  const TIME_SCALES = [1, 5, 10, 25, 50, 100];

  const state = {
    distanceKm: null,
    speedKmh: null,
    totalVirtualSeconds: 0,
    timeScale: TIME_SCALES[Number(timeScaleInput.value) || 2],
    animator: null,
    isRunning: false,
    isPaused: false,
    countdownActive: false,
  };

  // Инициализация аниматора маршрута
  state.animator = new RouteAnimator(routePath, routeTrail, car, cameraGroup);
  updateTimeScaleLabel();
  resetUi(true);

  // --- Валидация и расчёт времени ---

  function validateInputs() {
    let hasError = false;

    const distanceVal = distanceInput.value.trim();
    const speedVal = speedInput.value.trim();

    const distance = RouteCalculations.parsePositiveNumber(distanceVal);
    const speed = RouteCalculations.parsePositiveNumber(speedVal);

    // Расстояние
    if (distance == null) {
      distanceError.textContent = 'Введите расстояние в километрах (> 0).';
      distanceInput.closest('.field').classList.add('field--error');
      hasError = true;
    } else {
      distanceError.textContent = '';
      distanceInput.closest('.field').classList.remove('field--error');
    }

    // Скорость
    if (speed == null) {
      speedError.textContent = 'Введите скорость в км/ч (> 0).';
      speedInput.closest('.field').classList.add('field--error');
      hasError = true;
    } else {
      speedError.textContent = '';
      speedInput.closest('.field').classList.remove('field--error');
    }

    if (hasError) {
      computedTimeEl.textContent = '—';
      state.distanceKm = null;
      state.speedKmh = null;
      state.totalVirtualSeconds = 0;
      startBtn.disabled = true;
      return false;
    }

    const result = RouteCalculations.computeTravelTime(distance, speed);
    if (!result) {
      computedTimeEl.textContent = '—';
      startBtn.disabled = true;
      return false;
    }

    state.distanceKm = distance;
    state.speedKmh = speed;
    state.totalVirtualSeconds = result.totalSeconds;

    computedTimeEl.textContent = `${RouteCalculations.formatHoursMinutes(
      result.hours,
      result.minutes,
    )} (${RouteCalculations.formatHms(result.totalSeconds)})`;

    startBtn.disabled = false;
    return true;
  }

  function updateTimeScaleLabel() {
    const idx = Number(timeScaleInput.value) || 0;
    const scale = TIME_SCALES[idx] || 1;
    state.timeScale = scale;
    timeScaleValueEl.textContent = `${scale}x`;
    if (state.animator) state.animator.setTimeScale(scale);
  }

  // --- UI состояние ---

  function resetUi(initial = false) {
    state.isRunning = false;
    state.isPaused = false;
    state.countdownActive = false;

    if (!initial) {
      distanceInput.value = '';
      speedInput.value = '';
      computedTimeEl.textContent = '—';
      distanceError.textContent = '';
      speedError.textContent = '';
      distanceInput.closest('.field').classList.remove('field--error');
      speedInput.closest('.field').classList.remove('field--error');
    }

    percentProgressEl.textContent = '0%';
    distanceProgressEl.textContent = '0 км';
    timeProgressEl.textContent = '00:00:00';
    progressFill.style.width = '0%';
    progressFill.classList.remove('completed');

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    pauseBtn.textContent = 'Пауза';
    resetBtn.disabled = true;

    if (state.animator) {
      state.animator.reset();
    }
  }

  function setRunningState(running, paused) {
    state.isRunning = running;
    state.isPaused = paused;

    startBtn.disabled = running || state.countdownActive;
    pauseBtn.disabled = !running && !paused;
    resetBtn.disabled = running || state.countdownActive;

    pauseBtn.textContent = paused ? 'Продолжить' : 'Пауза';
  }

  // --- Анимация: countdown + запуск ---

  function showCountdownAndStart() {
    if (!validateInputs()) return;
    if (!state.animator) return;

    state.countdownActive = true;
    startBtn.disabled = true;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;

    let current = 3;
    countdownNumberEl.textContent = String(current);
    countdownEl.classList.add('countdown--visible');

    const interval = setInterval(() => {
      current -= 1;
      if (current > 0) {
        countdownNumberEl.textContent = String(current);
      } else {
        clearInterval(interval);
        countdownEl.classList.remove('countdown--visible');
        state.countdownActive = false;
        startAnimation();
      }
    }, 700);
  }

  function startAnimation() {
    if (!state.animator || state.totalVirtualSeconds <= 0) return;

    progressFill.classList.remove('completed');

    state.animator.configure({
      totalVirtualSeconds: state.totalVirtualSeconds,
      timeScale: state.timeScale,
      onUpdate: (progress, virtualElapsed, totalVirtual) => {
        const percent = RouteCalculations.progressToPercent(progress);
        percentProgressEl.textContent = `${percent}%`;
        progressFill.style.width = `${percent}%`;

        const traveledKm = (state.distanceKm || 0) * progress;
        distanceProgressEl.textContent = `${traveledKm.toFixed(1)} км`;

        timeProgressEl.textContent = RouteCalculations.formatHms(virtualElapsed);
      },
      onComplete: () => {
        progressFill.classList.add('completed');
        setRunningState(false, false);
        spawnConfetti();
      },
    });

    state.animator.reset();
    state.animator.start();
    setRunningState(true, false);
  }

  // --- Конфетти при завершении ---

  function spawnConfetti() {
    const pieces = 36;
    const colors = ['#f97316', '#22c55e', '#eab308', '#3b82f6', '#ec4899'];
    confettiLayer.innerHTML = '';

    for (let i = 0; i < pieces; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const left = Math.random() * 100;
      const delay = Math.random() * 0.25;
      const dx = (Math.random() - 0.5) * 160;
      piece.style.left = `${left}%`;
      piece.style.setProperty('--dx', `${dx}px`);
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${delay}s`;
      confettiLayer.appendChild(piece);
    }

    // Очистка после анимации
    setTimeout(() => {
      confettiLayer.innerHTML = '';
    }, 1800);
  }

  // --- Обработчики событий ---

  distanceInput.addEventListener('input', () => {
    validateInputs();
  });

  speedInput.addEventListener('input', () => {
    validateInputs();
  });

  timeScaleInput.addEventListener('input', () => {
    updateTimeScaleLabel();
  });

  startBtn.addEventListener('click', () => {
    showCountdownAndStart();
  });

  pauseBtn.addEventListener('click', () => {
    if (!state.animator) return;

    if (state.isPaused) {
      state.animator.resume();
      setRunningState(true, false);
    } else if (state.isRunning) {
      state.animator.pause();
      setRunningState(false, true);
    }
  });

  resetBtn.addEventListener('click', () => {
    if (state.animator) {
      state.animator.reset();
    }
    resetUi(false);
  });

  // Дополнительно: сбрасываем UI при обновлении вкладки / F5.
});

