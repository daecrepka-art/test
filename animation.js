/**
 * animation.js
 * Логика движения по SVG‑маршруту, работа с requestAnimationFrame.
 *
 * Основная идея:
 * - анимация живёт во "виртуальном времени" (секунды маршрута);
 * - реальное время умножается на коэффициент timeScale (1x, 5x, 10x...);
 * - на каждом кадре virtualElapsedSeconds += deltaRealSeconds * timeScale;
 * - прогресс = virtualElapsedSeconds / totalVirtualSeconds.
 */

class RouteAnimator {
  /**
   * @param {SVGPathElement} pathElement - основной путь маршрута
   * @param {SVGPathElement} trailElement - путь подсветки (для dashoffset)
   * @param {SVGGElement} carElement - иконка автомобиля
   * @param {SVGGElement} cameraGroup - группа для движения "камеры"
   */
  constructor(pathElement, trailElement, carElement, cameraGroup) {
    this.path = pathElement;
    this.trail = trailElement;
    this.car = carElement;
    this.cameraGroup = cameraGroup;

    this.totalPathLength = this.path.getTotalLength();
    this.trailTotalLength = this.trail.getTotalLength();

    // Инициализация dash‑анимации.
    this.trail.style.strokeDasharray = `${this.trailTotalLength} ${this.trailTotalLength}`;
    this.trail.style.strokeDashoffset = String(this.trailTotalLength);

    this._resetInternal();
  }

  _resetInternal() {
    this.totalVirtualSeconds = 0;
    this.virtualElapsedSeconds = 0;
    this.timeScale = 1;
    this.running = false;
    this.completed = false;
    this._rafId = null;
    this._lastRealTimestamp = 0;
    this.onUpdate = null;
    this.onComplete = null;
  }

  /**
   * Настройка анимации.
   * @param {number} totalVirtualSeconds - виртуальная длительность маршрута
   * @param {number} timeScale - во сколько раз виртуальное время быстрее реального
   * @param {Function} onUpdate - callback(progress, virtualElapsedSeconds, totalVirtualSeconds, point)
   * @param {Function} onComplete - callback()
   */
  configure({ totalVirtualSeconds, timeScale, onUpdate, onComplete }) {
    this.totalVirtualSeconds = Math.max(0.1, totalVirtualSeconds);
    this.timeScale = Math.max(0.01, timeScale || 1);
    this.onUpdate = typeof onUpdate === 'function' ? onUpdate : null;
    this.onComplete = typeof onComplete === 'function' ? onComplete : null;
    this.virtualElapsedSeconds = 0;
    this.completed = false;
  }

  /**
   * Запуск анимации с текущего прогресса (обычно 0).
   */
  start() {
    if (this.running || this.totalVirtualSeconds <= 0) return;
    this.running = true;
    this.completed = false;
    this._lastRealTimestamp = performance.now();
    this._loop();
  }

  /**
   * Пауза анимации.
   */
  pause() {
    if (!this.running) return;
    this.running = false;
    if (this._rafId != null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  /**
   * Продолжение анимации после паузы.
   */
  resume() {
    if (this.running || this.completed) return;
    this.running = true;
    this._lastRealTimestamp = performance.now();
    this._loop();
  }

  /**
   * Полный сброс к началу маршрута.
   */
  reset() {
    this.pause();
    this.virtualElapsedSeconds = 0;
    this.completed = false;
    this._updateScene(0);
  }

  /**
   * Обновление масштаба времени на лету.
   * @param {number} scale
   */
  setTimeScale(scale) {
    const newScale = Math.max(0.01, scale || 1);
    this.timeScale = newScale;
  }

  /**
   * Текущее значение прогресса [0, 1].
   */
  getProgress() {
    if (this.totalVirtualSeconds <= 0) return 0;
    return Math.min(1, this.virtualElapsedSeconds / this.totalVirtualSeconds);
  }

  /**
   * Главный цикл анимации.
   */
  _loop() {
    if (!this.running) return;

    const now = performance.now();
    const deltaMs = now - this._lastRealTimestamp;
    this._lastRealTimestamp = now;

    const deltaSeconds = deltaMs / 1000;
    this.virtualElapsedSeconds += deltaSeconds * this.timeScale;

    if (this.virtualElapsedSeconds >= this.totalVirtualSeconds) {
      this.virtualElapsedSeconds = this.totalVirtualSeconds;
      this.completed = true;
      this.running = false;
    }

    const progress = this.getProgress();
    this._updateScene(progress);

    if (this.onUpdate) {
      const point = this._getPointOnPath(progress);
      this.onUpdate(progress, this.virtualElapsedSeconds, this.totalVirtualSeconds, point);
    }

    if (this.completed) {
      if (this.onComplete) this.onComplete();
      return;
    }

    this._rafId = requestAnimationFrame(this._loop.bind(this));
  }

  /**
   * Обновление положения автомобиля, трассы и "камеры".
   */
  _updateScene(progress) {
    const clamped = Math.min(1, Math.max(0, progress));

    // Обновляем неоновый след: уменьшаем dashoffset, чтобы путь "проявлялся".
    const remaining = this.trailTotalLength * (1 - clamped);
    this.trail.style.strokeDashoffset = String(remaining);

    // Положение автомобиля.
    const point = this._getPointOnPath(clamped);
    const angleDeg = this._getAngleOnPath(clamped);

    // Автомобиль нарисован вокруг (0, 0), поэтому просто переносим его в точку.
    const transformCar = `translate(${point.x}, ${point.y}) rotate(${angleDeg})`;
    this.car.setAttribute('transform', transformCar);

    // Лёгкий follow‑эффект камеры: смещение группы навстречу машине.
    const centerX = 400;
    const centerY = 240;
    const dx = centerX - point.x;
    const dy = centerY - point.y;
    const factor = 0.25; // чем меньше, тем мягче следование
    const cameraTx = dx * factor;
    const cameraTy = dy * factor;
    this.cameraGroup.setAttribute('transform', `translate(${cameraTx}, ${cameraTy})`);
  }

  /**
   * Возвращает точку на пути по прогрессу.
   */
  _getPointOnPath(progress) {
    const length = this.totalPathLength * progress;
    const pt = this.path.getPointAtLength(length);
    return { x: pt.x, y: pt.y };
  }

  /**
   * Оценка угла касательной к пути в градусах.
   */
  _getAngleOnPath(progress) {
    const len = this.totalPathLength;
    const current = len * progress;
    const delta = Math.max(1, len * 0.002); // небольшое смещение по дуге
    const p1 = this.path.getPointAtLength(Math.max(0, current - delta));
    const p2 = this.path.getPointAtLength(Math.min(len, current + delta));
    const angleRad = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const angleDeg = (angleRad * 180) / Math.PI;
    return angleDeg;
  }
}

