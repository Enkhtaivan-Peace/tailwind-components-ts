import { motion, MotionValue } from 'framer-motion'
import React from 'react'
interface ICircleSvg {
    pathLength?: MotionValue
}
function CircleSvg(props:ICircleSvg) {
    const { pathLength } =props;
  return (
    <svg id="progress" width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="30" pathLength="1" className="bg" />
        <motion.circle
          cx="50"
          cy="50"
          r="30"
          pathLength="1"
          className="indicator"
          style={{ pathLength: pathLength ? pathLength : 80 }}
        />
      </svg>
  )
}

export default CircleSvg