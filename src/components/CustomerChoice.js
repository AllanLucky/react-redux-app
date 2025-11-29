import React, { useState } from 'react'

import { connect } from 'react-redux'
import { OrderBurger } from './redux/burgers/BurgerActions';

const CustomerChoice = (props) => {
  const [number, setNumber] = useState(1);
  return (
    <div className='container'>
      <h2 className='text'>Number of   Burger avbailable - {props.burgerBurns}</h2>
      <input type='text' className='input-field' placeholder='Enter your number' value={number} onChange={e => setNumber(e.target.value)} />
      <button className='btn' onClick={() => props.OrderBurger(number)}>Order burgerBurns</button>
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
    OrderBurger: (number) => dispatch(OrderBurger(number))
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(CustomerChoice);
