import Slider from 'components/ui/slider/Slider'
import CircleSvg from 'components/ui/svgs/circle'
import { motion } from 'framer-motion'
import { NextPage } from 'next'
import React, { useEffect, useRef, useState } from 'react'
import { Images } from 'utils/allImages'
import { useScroll } from 'framer-motion'
const sliderItems:Array<ISliderItem> = [
    {
        id:1,
        title: 'Slide 1',
        img: Images.image1,
        text: 'Энэ бол slide 1 текст',
        buttonText: 'Slide 1 Button'
    },
    {
        id:2,
        title: 'Slide 2',
        text: 'Энэ бол slide 2 текст',
        img: Images.image2,
        buttonText: 'Slide 2 Button'
    },
    {
        id:3,
        title: 'Slide 3',
        text: 'Энэ бол slide 3 текст',
        img: Images.image3,
        buttonText: 'Slide 3 Button'
    },
    {
        id:4,
        title: 'Slide 4',
        text: 'Энэ бол slide 4 текст',
        img: Images.image4,
        buttonText: 'Slide 3 Button'
    },
    {
        id:5,
        title: 'Slide 5',
        text: 'Энэ бол slide 5 текст',
        img: Images.image5,
        buttonText: 'Slide 5 Button'
    },
    {
        id:6,
        title: 'Slide 6',
        text: 'Энэ бол slide 6 текст',
        img: Images.image6,
        buttonText: 'Slide 6 Button'
    },
]

const SliderPage: NextPage = () => {
    const ref = useRef(null)
   const { scrollXProgress } = useScroll({ container: ref }); 
   
  return (
    <div>
        <Slider>
            { sliderItems.map( ( item, id ) => <MotionCard key={id} {...item} /> ) }
        </Slider>
    </div>
  )
}
interface ISliderItem {
    id:number;
    title: string;
    img: any;
    text: string;
    buttonText:string
}
interface IMotionCard extends ISliderItem {
}
function MotionCard( props:IMotionCard ) {
    const cardRef = useRef() as React.MutableRefObject<HTMLDivElement>
    const { id, title, img, text, buttonText } = props
    
    function onClick () {
        console.log(cardRef?.current)
    }
    return (
        <motion.div 
            ref={cardRef}
            className={`relative min-h-[10rem] min-w-[30rem] p-1 bg-slate-300 rounded-md overflow-hidden`}
            whileHover={{ scale : 1.1 ,zIndex: 100}}
            whileTap={{scale: 1.3  }}
            transition={{ duration: 1.2 }}
            onClick={onClick}
        >
            <motion.div className='relative z-50'>
                <motion.h2>{ title }</motion.h2>
                <motion.p>{ text }</motion.p>
                <motion.button className=' bg-black px-4 py-2 text-white'>{ buttonText }</motion.button>
            </motion.div>
            <motion.img  src={ img.default.src } className=" w-ful h-full absolute top-0 left-0 z-40 pointer-events-none" />
        </motion.div>
        )
}
export default SliderPage