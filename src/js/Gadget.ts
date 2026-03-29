import type Buyable from "./Buyable.js";

export default class Gadget implements Buyable {
      constructor(
    readonly id: number,
    readonly name: string,
    readonly price: number,
    readonly isMultiple: boolean = true
  ) {}
}