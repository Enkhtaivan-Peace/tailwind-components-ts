import { NextPage } from 'next'
import React,{ useEffect, useRef, useState} from 'react'
import debounce from "lodash.debounce"

const WindowPage:NextPage = () => {
    const containerRef = useRef() as React.MutableRefObject<HTMLDivElement>;
    const div1Ref = useRef() as React.MutableRefObject<HTMLDivElement>;
    const div2Ref = useRef() as React.MutableRefObject<HTMLDivElement>;
    const div3Ref = useRef() as React.MutableRefObject<HTMLDivElement>;

    const [ positionRect , setPositionRect ] = useState<any>( {
        top: null,
        bottom: null,
        left: null,
        right: null,
        elementName: null
    } )

    const [ positionOffset, setPositionOffset ] = useState<any>( { 
         offsetHeight:null, 
         offsetLeft:null,
         offsetTop: null, 
         offsetWidth: null,
         elementName: null
     } )

    const [ pageXY, setPageXY ] = useState<any>({ pageX: null, pageY: null })
    const [ screenXY, setScreenXY ] = useState<any>({ screenX: null, screenY: null })

    function handleClick( e:React.MouseEvent<HTMLDivElement> ): void {
        // console.log(e.currentTarget.getBoundingClientRect())
        // console.log(e.currentTarget.getBoundingClientRect().top)
        // console.log(e.currentTarget.offsetTop)
        const elementName = e.currentTarget.innerText
        const {  top, left, bottom, right } = e.currentTarget.getBoundingClientRect()
        setPositionRect( (prev:any) => (  { ...prev, top, left, bottom, right,elementName } ))

        const {  offsetHeight, offsetLeft, offsetParent, offsetTop, offsetWidth } = e.currentTarget
        console.log( offsetHeight, offsetLeft, offsetTop, offsetWidth)
        console.log( 'clientX',e.clientX) // mouse - ийн дарагдсан цэг нь viewport - ийн өргөнтэй хэвтээ тэнхлэгээр шууд харцуулсан байршил 
        console.log( 'clientY',e.clientY) // mouse - ийн дарагдсан цэг нь viewport - ийн өндөртэй босоо тэнхлэгээр шууд харцуулсан байршил 

        setPositionOffset( (prev: any) => ( { ...prev, offsetHeight, offsetLeft, offsetTop, offsetWidth,elementName  } ))
    }

   
  useEffect(() => {
    const mouseMove = (e:any) => {
        console.log(`x:`,e.pageX, `y:`,e.pageY)
        setPageXY(( prev: any ) => ( { ...prev, pageX: e.pageX, pageY: e.pageY} ))
        setScreenXY(( prev : any ) => ( { ...prev, screenX: e.screenX, screenY: e.screenY } ))
    }

    const debouncedMouseMove = debounce(mouseMove, 1000)
    document.addEventListener('mousemove', debouncedMouseMove )
    return () => {
        document.removeEventListener('mousemove', debouncedMouseMove)
    }
  },[])
  return (
    <div className='windowPage'>
        <div>
            <h2>Тухайн елэмэнтийн Viewport - той шууд харьцуулсан байршил /  getBoundingClientRect /:  </h2>
            <span> Div - ийн нэр: { positionRect.elementName }</span><br/>
            <span> Дээд ирмэг: { positionRect.top }</span><br/>
            <span> Доод ирмэг: { positionRect.bottom }</span><br/>
            <span> зүүн ирмэг: { positionRect.left }</span><br/>
            <span> баруун ирмэг: { positionRect.right }</span><br/>
        </div>

        <div className='my-10'>
            <h2>Тухайн елэмэнтийн Parent элэмэнттэйгээ шууд харьцуулсан байршил /  offsets /:  </h2>
            <span> Div - ийн нэр: { positionOffset.elementName }</span><br/>
            <span> өндөр: { positionOffset.offsetHeight }</span><br/>
            <span> зүүнээс: { positionOffset.offsetLeft }</span><br/>
            <span> дээрээс: { positionOffset.offsetTop }</span><br/>
            <span> өргөн: { positionOffset.offsetWidth }</span><br/>
        </div>
        <div ref={containerRef} id='element' className='flex flex-col relative  gap-2 justify-center p-8 bg-slate-400'>
            <div ref={ div1Ref } className=' bg-slate-300 px-4' onClick={ handleClick}>
                <a className='#'>A</a>
            </div>
            <div ref={ div2Ref } className=' bg-slate-300 px-4' onClick={ handleClick}>
                <a className='#'>B</a>
            </div>
            <div ref= { div3Ref } className=' bg-slate-300 px-4' onClick={handleClick}>
                <a className='#'>C</a>
            </div>
        </div>

        <div className='my-10'>
            <h2>ClientX/Y :  рендер хийгдсэн хуудсын зүүн дээд булантай шууд харьцуулсан координат</h2>
            <span>clientX: {  pageXY.pageX }</span><br/>
            <span>clientY: {  pageXY.pageY }</span>
        </div>
        <div>
            <h2>ScreenX/Y :  physical screen буюу monitor - ийн resolution - тай шууд харцуулсан координат</h2>
            <span>screenX: {  screenXY.screenX }</span><br/>
            <span>screenY: {  screenXY.screenY }</span>
        </div>
    </div>
  )
}

export default WindowPage