import { VALIDATION } from "../config/validation";

export function validateName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Введите имя";
  }
  if (trimmed.length > VALIDATION.nameMaxLength) {
    return `Не более ${VALIDATION.nameMaxLength} символов`;
  }
  return undefined;
}

export function validateIntInRange(
  raw: string,
  min: number,
  max: number,
  label: string,
): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Поле не может быть пустым";
  }

  if (!/^\d+$/.test(trimmed)) {
    return "Только цифры";
  }

  const n = Number(trimmed);

  if (n < min || n > max) {
    return `${label}: от ${min} до ${max}`;
  }

  return undefined;
}

export function validateTimer(
  minutesRaw: string,
  secondsRaw: string,
): string | undefined {
  const minErr = validateIntInRange(
    minutesRaw,
    0,
    VALIDATION.timerMinutesMax,
    "Минуты",
  );

  if (minErr) {
    return minErr;
  }

  const secErr = validateIntInRange(
    secondsRaw,
    0,
    VALIDATION.timerSecondsMax,
    "Секунды",
  );

  if (secErr) {
    return secErr;
  }

  const total = Number(minutesRaw) * 60 + Number(secondsRaw);

  if (total < VALIDATION.timerMinSeconds) {
    return `Минимум ${VALIDATION.timerMinSeconds} секунд`;
  }

  if (total > VALIDATION.timerMaxMinutes * 60) {
    return `Максимум ${VALIDATION.timerMaxMinutes} минут`;
  }

  return undefined;
}
