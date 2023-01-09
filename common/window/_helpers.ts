import React, { useCallback } from 'react'

function useWindowHelpers() {
    
    const getVh = useCallback(() => {
        return Math.max( document.documentElement.clientHeight || 0, window.innerHeight || 0 );
    },[])

    const getVw = useCallback(() => {
        return Math.max( document.documentElement.clientWidth || 0, window.innerWidth || 0 );
    },[])

    const getScrollY = useCallback(() => {
        return  window.scrollY 
    },[])

    const getScrollX = useCallback(() => {
        return  window.scrollX 
    },[])

    
    return { getVh, getVw , getScrollY, getScrollX }
}

export default useWindowHelpers