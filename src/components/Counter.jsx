import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../redux/counterSlice'

const Counter = () => {
    const [amount,setAmount]= useState(0)
    const {count} = useSelector(state=>state.counterReducer)
    const dispatch = useDispatch()

   const handleIncrementAmount = ()=>{
    if(amount){
        dispatch(incrementByAmount(+amount))
    }
    else{
        alert("please enter a valid amount")
    }

    }
    return (
        <div className='border rounded text-center p-5'>
            <h1 style={{ fontSize: '100px' }}>{count}</h1>
            <div className='d-flex justify-content-between my-5' style={{ width: '500px' }}>
                <button onClick={()=>dispatch(decrement())} className='btn btn-danger'>DECREMENT</button>
                <button onClick={()=>dispatch(reset())} className='btn btn-warning'>RESET</button>
                <button onClick={()=>dispatch(increment())} className='btn btn-success'>INCREMENT</button>


            </div>
            <div className='d-flex justify-content-between my-5'>
                <input onChange={e=>setAmount(e.target.value)} type="text" placeholder='enter the value to be incremented' className='form-control' />
                <button onClick={handleIncrementAmount} className='btn btn-primary ms-3'>Increment by amount</button>
            </div>
        </div>
    )
}

export default Counter