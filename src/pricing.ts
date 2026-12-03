/**
 * Правила скидок и доставки магазина.
 *
 * Задание: покрыть функции этого модуля тестами (bun:test).
 */

export const FREE_SHIPPING_THRESHOLD = 2000;
export const SHIPPING_COST = 300;
export const EXPRESS_SURCHARGE = 500;

/** Округляет деньги до копеек. */
export function roundMoney(value: number): number {
    return Math.round(value * 100) / 100;
}

/**
 * Доля скидки от суммы заказа:
 * - от 10000 - 15%;
 * - от 5000 - 10%;
 * - от 1000 - 5%;
 * - меньше 1000 - 0.
 */
export function discountRate(subtotal: number): number {
    if (subtotal >= 10000) return 0.15;
    if (subtotal >= 5000) return 0.1;
    if (subtotal >= 1000) return 0.05;
    return 0;
}

/**
 * Стоимость доставки.
 * Бесплатная доставка - при сумме заказа (после скидки) от FREE_SHIPPING_THRESHOLD.
 * Экспресс-доставка всегда стоит EXPRESS_SURCHARGE дополнительно.
 */
export function shippingCost(orderTotal: number, express = false): number {
    const base = orderTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    return base + (express ? EXPRESS_SURCHARGE : 0);
}
