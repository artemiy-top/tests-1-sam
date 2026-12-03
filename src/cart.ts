/**
 * Корзина интернет-магазина.
 *
 * Задание: покрыть класс Cart и его взаимодействие с pricing.ts тестами (bun:test).
 */
import { discountRate, roundMoney, shippingCost } from './pricing';

export interface CartLine {
    id: string;
    price: number;
    quantity: number;
}

export default class Cart {
    private lines: CartLine[] = [];

    /**
     * Добавляет товар. Если товар уже в корзине, увеличивает его количество,
     * сохраняя исходную цену. Бросает Error на некорректные аргументы.
     */
    addItem(id: string, price: number, quantity = 1): void {
        if (id.trim() === '') throw new Error('Item id must not be empty');
        if (!Number.isFinite(price) || price <= 0) throw new Error('Price must be greater than zero');
        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new Error('Quantity must be a positive integer');
        }

        const existing = this.lines.find((line) => line.id === id);
        if (existing) {
            existing.quantity += quantity;
            return;
        }
        this.lines.push({ id, price: roundMoney(price), quantity });
    }

    /** Удаляет товар из корзины. Отсутствие товара не является ошибкой. */
    removeItem(id: string): void {
        this.lines = this.lines.filter((line) => line.id !== id);
    }

    /**
     * Устанавливает количество товара. Количество 0 удаляет товар.
     * Бросает Error, если товара нет в корзине или количество некорректно.
     */
    setQuantity(id: string, quantity: number): void {
        if (!Number.isInteger(quantity) || quantity < 0) {
            throw new Error('Quantity must be a non-negative integer');
        }
        if (quantity === 0) {
            this.removeItem(id);
            return;
        }
        const line = this.lines.find((item) => item.id === id);
        if (!line) throw new Error(`Unknown item: ${id}`);
        line.quantity = quantity;
    }

    /** Копия позиций корзины. */
    get items(): CartLine[] {
        return this.lines.map((line) => ({ ...line }));
    }

    /** Сумма всех позиций без скидки и доставки. */
    subtotal(): number {
        const sum = this.lines.reduce((acc, line) => acc + line.price * line.quantity, 0);
        return roundMoney(sum);
    }

    /** Размер скидки в деньгах. */
    discount(): number {
        return roundMoney(this.subtotal() * discountRate(this.subtotal()));
    }

    /** Итог к оплате: сумма со скидкой и доставкой. */
    total(express = false): number {
        const afterDiscount = roundMoney(this.subtotal() - this.discount());
        return roundMoney(afterDiscount + shippingCost(afterDiscount, express));
    }

    /** Общее количество единиц товара. */
    get itemCount(): number {
        return this.lines.reduce((acc, line) => acc + line.quantity, 0);
    }

    /** Очищает корзину. */
    clear(): void {
        this.lines = [];
    }
}
