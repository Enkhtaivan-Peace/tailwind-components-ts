import React, { useEffect, useState, useCallback, useRef } from 'react'
import { IDomElementData } from './_interface';
import debounce from "lodash.debounce"
import { useEventListener, useIsomorphicLayoutEffect  } from 'usehooks-ts';

function useDomElement(domElement:React.MutableRefObject<any>) {
    const [ elementData, setElementData ] = useState<IDomElementData | {}>({
        clientTop: 0,
        clientLeft: 0,
        clientWidth: 0,
        clientHeight: 0,
        offsetHeight: 0,
        offsetLeft: 0,
        offsetTop: 0,
        offsetWidth: 0
    });
    const element = domElement?.current ? domElement.current : null
    const handleDomElement = useCallback(()=>{
        setElementData({
            ...elementData,
            clientTop: element?.clientTop,
            clientLeft: element?.clientLeft,
            clientWidth: element?.clientWidth,
            clientHeight: element?.clientHeight,
            offsetHeight: element?.offsetHeight,
            offsetLeft:element?.offsetLeft,
            offsetTop:element?.offsetTop,
            offsetWidth:element?.offsetWidth
        });
    },[elementData]);

    const handleCurrentDomElement = (e:any) => {
        const el = e.target;
        console.log('e',e);
        
    }

    const debouncedHandleDomElement = debounce(handleDomElement, 300);
    
    useEventListener('resize', debouncedHandleDomElement)

    useIsomorphicLayoutEffect(()=>{
        debouncedHandleDomElement();
    },[])
    
  
    return  { elementData,handleCurrentDomElement }
}

export default useDomElement