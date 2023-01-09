import { NextPage } from 'next'
import React,{useRef} from 'react'

const WindowPage:NextPage = () => {
    const ref = useRef() as React.MutableRefObject<HTMLDivElement>;

    function handleClick(e:MouseEvent){
        console.log('e', e)
    }
  return (
    <div>
        <div ref={ref} id='element' className='flex gap-2 justify-center bg-slate-400'>
            <div className=' bg-slate-300 px-4' onClick={(e) => handleClick(e)}>
                <a className='#'>A</a>
            </div>
            <div className=' bg-slate-300 px-4' onClick={(e) => handleClick(e)}>
                <a className='#'>B</a>
            </div>
            <div className=' bg-slate-300 px-4' onClick={(e) => handleClick(e)}>
                <a className='#'>C</a>
            </div>
        </div>
    </div>
  )
}

export default WindowPage