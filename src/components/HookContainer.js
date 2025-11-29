import { useDispatch, useSelector } from "react-redux";
import { OrderPizza } from './redux'

const HookContainer = () => {
  const pizzaBase = useSelector(state => state.pizza.pizzaBase);
  const dispatch = useDispatch();


  return (
    <div className='container'>
      <h2 className='text'>Number of   Pizza avbailable - {pizzaBase}</h2>
      <button className='btn' onClick={() => dispatch(OrderPizza())}>Order Pizzaa</button>
    </div>
  )
}

export default HookContainer;

