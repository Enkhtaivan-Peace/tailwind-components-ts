import { NextPage } from 'next'
import React, { useState } from 'react'
import {dummy} from "factory/dummy.js";
import Factory from 'factory/Factory';
import Button from 'components/ui/button/Button';
const OptimizationPage:NextPage = () => {
    const { items } = dummy;
    const [reload, setReload] = useState<boolean>(false);
    const [count, setCount] = useState<number>(0);
    const doSomething = () => {
        setCount(prev => prev +1);
        console.log('doSomething function runned')
    }

    const hardReload = () => {
        setReload(prev =>!prev);
        console.log('hard re-rendering components')
    }

    
  return (
    <div>
        { items.map( (card, idx) => <Factory key={idx} component={card} hard={reload} /> ) }
        <Button text='click this' onClick={doSomething} info btnTextColor='#fff' md />
        {count}<br />
        <div className='py-4'>
            <Button text= { `${reload ? 'enabled ': 'disabled '} hard Re-rendering components`} onClick={hardReload} info btnTextColor='#fff' sm /><br/>
           
        </div>
    </div>
  )
}

export default OptimizationPage