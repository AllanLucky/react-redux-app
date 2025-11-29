import { ORDER_BURGER } from "./BurgerTypes";

const initialState = {
  burgerBurns: 1000
}

const burgerReducer = (state = initialState, action) => {
  switch (action.type) {
    case ORDER_BURGER:
      return {
        ...state,
        burgerBurns: state.burgerBurns - action.payload,
      }
    default:
      return state
  }
}
export default burgerReducer;