import { combineReducers } from "redux";
import PizzaReducer from "./pizza/PizzaReducer";
import burgerReducer from "./burgers/BurgerReducer";
import productReducer from "./products/ProductsReducer";

const RootReducer = combineReducers({
  pizza: PizzaReducer,
  burger: burgerReducer,
  product: productReducer
})

export default RootReducer