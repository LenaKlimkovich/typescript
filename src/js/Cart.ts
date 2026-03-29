import type Buyable from "./Buyable.js";

export default class Cart {
  private _items: { item: Buyable; amount: number }[] = [];

  add(item: Buyable): void {
    const added = this._items.find((it) => it.item.id === item.id);

    if (added) {
      if (item.isMultiple) {
        added.amount += 1;
      }
      return;
    } else {
      this._items.push({ item, amount: 1 });
    }
  }

  get items(): { item: Buyable; amount: number }[] {
    return [...this._items];
  }

  totalNoDiscount(): number {
    return this._items.reduce(
      (sum, item) => sum + item.item.price * item.amount,
      0,
    );
  }

  totalWithDiscount(discount: number): number {
    const total = this._items.reduce(
      (sum, item) => sum + item.item.price * item.amount,
      0,
    );
    return total - (total * discount) / 100;
  }

  deleteItem(id: number): void {
    this._items = this._items.filter((it) => it.item.id !== id);
  }

  decrease(id: number): void {
    const added = this._items.find((it) => it.item.id === id);
    if (!added) {
      return;
    }
    if (!added.item.isMultiple) {
      this.deleteItem(id);
      return;
    }

    added.amount -= 1;

    if (added.amount === 0) {
      this.deleteItem(id);
    }
  }
}
