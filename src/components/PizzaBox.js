import React from 'react'
import { OrderPizza } from './redux'
import { connect } from 'react-redux'

const PizzaBox = (props) => {
  console.log(props);
  return (
    <div className='container'>
      <h2 className='text'>Number of   Pizza avbailable - {props.pizzaBase}</h2>
      <button className='btn' onClick={props.OrderPizza}>Order Pizzaa</button>
    </div>
  )
}

const mapStateToProps = (state) => {
  return {
    pizzaBase: state.pizza.pizzaBase
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    OrderPizza: () => dispatch(OrderPizza())
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(PizzaBox);
