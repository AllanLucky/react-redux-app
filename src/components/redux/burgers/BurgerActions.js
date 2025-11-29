import { ORDER_BURGER } from "./BurgerTypes"

export const OrderBurger = (number = 1) => {
  return {
    type: ORDER_BURGER,
    payload: number
  }
}