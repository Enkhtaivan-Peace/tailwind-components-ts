import React, {  useEffect, useState } from 'react'
import { IWindowSizes } from './_interface';
import debounce from "lodash.debounce"
import useWindowHelpers from './_helpers';
function useWindow() {
    const [windowSizes, setWindowSizes] = useState<IWindowSizes |{}>({});
    const { getVh, getVw , getScrollY, getScrollX } = useWindowHelpers();
   
    function handleResize(){
        setWindowSizes({ 
          ...windowSizes, 
          clientHeight: getVh(),
          clientWidth: getVw(),
        
      })
    }
    function handleScroll(){
        setWindowSizes({
            ...windowSizes,
            scrollY: getScrollY(),
            scrollX: getScrollX(),
        });
    }
    
    const debouncedResize = debounce(handleResize, 300)
    const debouncedScroll = debounce(handleScroll, 300)
   
    useEffect(() => {
        window.addEventListener("resize", debouncedResize);
        window.addEventListener("scroll", debouncedScroll);
        return () => {
          window.removeEventListener("resize", debouncedResize);
          window.removeEventListener("scroll", debouncedScroll);
        }
      }, [getVh,getVw,getScrollY,getScrollX])
  return {
    windowSizes
  }
}

export default useWindow