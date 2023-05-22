import { AnimatePresence, motion, usePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react'
import { ISlider } from './_interface'

function Slider(props: ISlider) {
    const { children } = props
    const ref = useRef() as React.MutableRefObject<HTMLDivElement>
    const [offsetWidth, setOffsetWidth ] = useState<number>(0)
    // isPresent false байвал React tree - ээс элэмэнт устгагдсан байна
    // гэхдээ AnimatePresence нь safeToRemove функц дуудагдах хүртэл React tree - ээс элэмэнтийг устгахгүй
    const [ isPresent, safeToRemove ] = usePresence()

    useEffect(() => {
        !isPresent && setTimeout( safeToRemove, 1000 )

        if(ref.current) {
            const offWidth = ref.current.offsetWidth
            setOffsetWidth(offWidth)
        }
    },[isPresent])
  return (
    <AnimatePresence>
        <motion.div 
           ref={ref}
           className=' flex h-[23rem] gap-10 cursor-grab px-4' 
           animate={ { scale: [1, 1, 1, 1], rotate: [0, 30, 60, 240, 360 ] } }
           drag="x"
           dragConstraints={{ right: 0, left: -offsetWidth }}
           dragTransition={{ bounceStiffness: 900, bounceDamping: 12 }}
        >
            {children}
        </motion.div>
    </AnimatePresence>
  )
}

export default Slider