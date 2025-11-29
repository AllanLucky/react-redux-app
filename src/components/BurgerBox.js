import React from 'react'

import { connect } from 'react-redux'
import { OrderBurger } from './redux/burgers/BurgerActions';

const BurgerBox = (props) => {
  console.log(props);
  return (
    <div className='container'>
      <h2 className='text'>Number of   Burger avbailable - {props.burgerBurns}</h2>
      <button className='btn' onClick={props.OrderBurger}>Order burgerBurns</button>
    </div>
  )
}

const mapStateToProps = (state) => {
  return {
    burgerBurns: state.burger.burgerBurns
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    OrderBurger: () => dispatch(OrderBurger())
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(BurgerBox);
