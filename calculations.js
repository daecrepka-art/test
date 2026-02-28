/**
 * calculations.js
 * Чистые функции для валидации ввода и расчёта времени / прогресса.
 */

const RouteCalculations = (() => {
  /**
   * Безопасный парсинг значения из input.
   * Возвращает число > 0 или null, если значение некорректно.
   */
  function parsePositiveNumber(value) {
    if (value == null) return null;
    const n = Number(String(value).replace(',', '.'));
    if (!Number.isFinite(n) || n <= 0) return null;
    return n;
  }

  /**
   * Расчёт времени в пути в секундах на основе расстояния (км) и скорости (км/ч).
   * Возвращает объект { totalSeconds, hours, minutes } или null при ошибке.
   */
  function computeTravelTime(distanceKm, speedKmh) {
    const d = parsePositiveNumber(distanceKm);
    const v = parsePositiveNumber(speedKmh);
    if (d == null || v == null) {
      return null;
    }

    const hoursFloat = d / v; // t = S / v, в часах
    const totalSeconds = hoursFloat * 3600;

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);

    return { totalSeconds, hours, minutes };
  }

  /**
   * Форматирование длительности (секунды) в HH:MM:SS.
   */
  function formatHms(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;

    const pad = (x) => String(x).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
  }

  /**
   * Форматирование (часы, минуты) в человекочитаемый вид: "10 ч 15 мин".
   */
  function formatHoursMinutes(hours, minutes) {
    const parts = [];
    if (hours > 0) parts.push(`${hours} ч`);
    if (minutes > 0 || parts.length === 0) parts.push(`${minutes} мин`);
    return parts.join(' ');
  }

  /**
   * Перевод прогресса [0, 1] в проценты с 1 знаком после запятой.
   */
  function progressToPercent(progress) {
    const p = Math.min(1, Math.max(0, progress));
    return (p * 100).toFixed(1);
  }

  return {
    parsePositiveNumber,
    computeTravelTime,
    formatHms,
    formatHoursMinutes,
    progressToPercent,
  };
})();

