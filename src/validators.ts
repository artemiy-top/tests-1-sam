/**
 * Простые валидаторы пользовательских данных.
 *
 * Задание: покрыть функции этого модуля тестами (bun:test).
 */

/** Возвращает true, если строка похожа на e-mail: one@example.com */
export function isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value);
}

/** Приводит e-mail к каноническому виду: обрезает пробелы и опускает регистр. */
export function normalizeEmail(value: string): string {
    return value.trim().toLowerCase();
}

export type PasswordIssue = 'too-short' | 'no-letter' | 'no-digit';

/**
 * Проверяет пароль и возвращает список нарушений.
 * Пустой список означает, что пароль валиден.
 *
 * Правила:
 * - длина не меньше 8 символов;
 * - есть хотя бы одна латинская буква;
 * - есть хотя бы одна цифра.
 */
export function validatePassword(password: string): PasswordIssue[] {
    const issues: PasswordIssue[] = [];
    if (password.length < 8) issues.push('too-short');
    if (!/[a-z]/i.test(password)) issues.push('no-letter');
    if (!/\d/.test(password)) issues.push('no-digit');
    return issues;
}

/**
 * Приводит телефон к виду `+79991234567`.
 * Принимает 10 цифр (9991234567) или 11 цифр, начинающихся с 7 или 8.
 * Для любого другого ввода возвращает null.
 */
export function normalizePhone(raw: string): string | null {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 10) return '+7' + digits;
    if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
        return '+7' + digits.slice(1);
    }
    return null;
}
