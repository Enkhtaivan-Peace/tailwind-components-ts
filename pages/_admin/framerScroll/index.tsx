import { motion } from 'framer-motion';
import { NextPage } from 'next'
import React from 'react'

interface IBlog {
    image: string;
    h2: string;
    p: string;
}
const blogList:Array<IBlog> = [
    {
        image: "🍅",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍊",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍋",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍐",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍏",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍅",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍆",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      },
      {
        image: "🍇",
        h2: "Fruit and vegetables",
        p: "They are reallly good for you...."
      }
];

const FramerScroll : NextPage = () => {
  return (
    <div className=''>
        {
            blogList.map((item, id) => (
                <div key={id} className=' min-h-screen flex items-center justify-around bg-[#5dafb8] text-white'>
                    <Card {...item} id={id} />
                </div>
            ))
        }
    </div>
  )
}

const imageAnimate={
    offscreen:{ x:-100, opacity:0 },
    onscreen:{
        x:0,
        opacity:1,
        rotate:[0,10,0],
        transition: {
            type:"spring",
            bounce:0.4,
            duration:1
        }
    }

}

const textAnimate = {
    offscreen:{ y:100, opacity:0 },
    onscreen:{
        y:0,
        opacity:1,
        transition: {
            type:"spring",
            bounce:0.4,
            duration:1 
        }
    }
}

interface ICard extends IBlog {
    id: number | string;
}
function Card({ image, h2, p,id }: ICard) {
    return (
      <motion.div className=" h-[50vh] w-[35vh] rounded-md shadow-md p-8 bg-[#75b2c5]" id={id + "-card"}
          initial={"offscreen"}
          whileInView={"onscreen"}
          viewport={{once:true, amount:0.5}}
          transition={{staggerChildren:0.5}}
      >
        <motion.div className="flex items-center justify-around h-[20vh] shadow-md rounded-md text-[15vh] bg-gradient-to-r from-indigo-500" variants={imageAnimate}>{image}</motion.div>
        <motion.h2  variants={textAnimate}>{h2}</motion.h2>
        <motion.p variants={textAnimate}>{p}</motion.p>
      </motion.div>
    );
  }

export default FramerScroll