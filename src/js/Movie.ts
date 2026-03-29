import type Buyable from "./Buyable.js";

export default class Movie implements Buyable {
      constructor(
    readonly id: number,
    readonly name: string,
    readonly year: number,
    readonly country: string,
    readonly slogan: string,
    readonly genre: string,
    readonly duration: number, 
    readonly price: number,
    readonly isMultiple: boolean = false,
  ) {}
}