import { log } from 'console';
import { motion, useScroll } from 'framer-motion';
import { NextPage } from 'next'
import React, { useState,useRef } from 'react'
import { ClimbingBoxLoader } from 'react-spinners';
const ScrollingEffectsPage : NextPage = () => {
    const containerRef = useRef() as React.MutableRefObject<HTMLDivElement>;
    const framerScrollRef = useRef() as React.MutableRefObject<HTMLDivElement>;
    const [ scrollXY, setScrollXY ] = useState<any>({ scrollX: null, scrollY: null })
    const [ framerScrollY, setFramerScrollY ] = useState<number>(0)
    const { scrollYprogress } = useScroll() as any
    const handleScroll = ( e:React.UIEvent<HTMLElement> ) => {
        const scrollY = e.currentTarget?.scrollTop
        const scrollX = e.currentTarget?.scrollLeft
        setScrollXY( ( prev: any ) => ( { ...prev, scrollX, scrollY } ))
    }
    
    const handleScrollIntoView  = () => {
        containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' })
    }

    const handleFramerScroll = () => {
        const scrollTop: number =  framerScrollRef.current?.scrollTop
        const maxScrollTop: number = framerScrollRef.current?.scrollHeight - framerScrollRef.current?.clientHeight;
        const percentScroll: number = Math.abs(scrollTop * 100 / maxScrollTop)
        setFramerScrollY( percentScroll )
        console.log( maxScrollTop, scrollTop, percentScroll )
        console.log('aaa',framerScrollRef.current?.scrollHeight)
    }
  return (
    <div className='relative'>
        <span>scrollY :{scrollXY.scrollY}</span><br/>
        <span>scrollX :{scrollXY.scrollX}</span>
        <div ref={containerRef} className='flex flex-col gap-4 w-full h-52 p-8 bg-slate-400 overflow-y-scroll' onScroll={handleScroll}>
            <div className=' h-20 bg-yellow-200'>1</div>
            <div className=' h-20 bg-yellow-200'>2</div>
            <div className=' h-20 bg-yellow-200'>3</div>
            <div className=' h-20 bg-yellow-200'>4</div>
            <div className=' h-20 bg-yellow-200'>5</div>
            <div className=' h-20 bg-yellow-200'>6</div>
        </div>
        <button onClick={handleScrollIntoView} className=" bg-green-300 p-4 m-2">scroll into view me</button>

        <motion.div className='progress-bar' style={{ width: `${framerScrollY}%` }} />
        { framerScrollY }
        <motion.div className=' max-w-[500px] relative h-48 overflow-y-scroll  mx-auto bg-green-50' ref={framerScrollRef} onScroll={handleFramerScroll}>
             <h2> useScroll demo </h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ac rhoncus quam.</p>

            <p>Fringilla quam urna. Cras turpis elit, euismod eget ligula quis, imperdiet sagittis justo. In viverra fermentum ex ac vestibulum. Aliquam eleifend nunc a luctus porta. Mauris laoreet augue ut felis blandit, at iaculis odio ultrices. Nulla facilisi. Vestibulum cursus ipsum tellus, eu tincidunt neque tincidunt a.</p>

            <h2>Sub-header</h2>
            <p>In eget sodales arcu, consectetur efficitur metus. Duis efficitur tincidunt odio, sit amet laoreet massa fringilla eu.</p>

            <p>Pellentesque id lacus pulvinar elit pulvinar pretium ac non urna. Mauris id mauris vel arcu commodo venenatis. Aliquam eu risus arcu. Proin sit amet lacus mollis, semper massa ut, rutrum mi.</p>

            <p>Sed sem nisi, luctus consequat ligula in, congue sodales nisl.</p>

            <p>Vestibulum bibendum at erat sit amet pulvinar. Pellentesque pharetra leo vitae tristique rutrum. Donec ut volutpat ante, ut suscipit leo.</p>

            <h2>Sub-header</h2>
            <p>Maecenas quis elementum nulla, in lacinia nisl. Ut rutrum fringilla aliquet. Pellentesque auctor vehicula malesuada. Aliquam id feugiat sem, sit amet tempor nulla. Quisque fermentum felis faucibus, vehicula metus ac, interdum nibh. Curabitur vitae convallis ligula. Integer ac enim vel felis pharetra laoreet. Interdum et malesuada fames ac ante ipsum primis in faucibus. Pellentesque hendrerit ac augue quis pretium.</p>

            <p>Morbi ut scelerisque nibh. Integer auctor, massa non dictum tristique, elit metus efficitur elit, ac pretium sapien nisl nec ante. In et ex ultricies, mollis mi in, euismod dolor.</p>

            <p>Quisque convallis ligula non magna efficitur tincidunt.</p>

            <p>Pellentesque id lacus pulvinar elit pulvinar pretium ac non urna. Mauris id mauris vel arcu commodo venenatis. Aliquam eu risus arcu. Proin sit amet lacus mollis, semper massa ut, rutrum mi.</p>

            <p>Sed sem nisi, luctus consequat ligula in, congue sodales nisl.</p>

            <p>Vestibulum bibendum at erat sit amet pulvinar. Pellentesque pharetra leo vitae tristique rutrum. Donec ut volutpat ante, ut suscipit leo.</p>

            <h2>Sub-header</h2>
            <p>Maecenas quis elementum nulla, in lacinia nisl. Ut rutrum fringilla aliquet. Pellentesque auctor vehicula malesuada. Aliquam id feugiat sem, sit amet tempor nulla. Quisque fermentum felis faucibus, vehicula metus ac, interdum nibh. Curabitur vitae convallis ligula. Integer ac enim vel felis pharetra laoreet. Interdum et malesuada fames ac ante ipsum primis in faucibus. Pellentesque hendrerit ac augue quis pretium.</p>

            <p>Morbi ut scelerisque nibh. Integer auctor, massa non dictum tristique, elit metus efficitur elit, ac pretium sapien nisl nec ante. In et ex ultricies, mollis mi in, euismod dolor.</p>

            <p>Quisque convallis ligula non magna efficitur tincidunt.</p>
        </motion.div>
    </div>
  )
}

export default ScrollingEffectsPage