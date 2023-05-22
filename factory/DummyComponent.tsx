import React from 'react'
import { DummyContext, useDummyContext } from './dummyContext'

function DummyComponent() {
    const { updateIsActive, isActive } = useDummyContext()
    console.log('isActive', isActive)
  return (
    <DummyContext.Consumer>
        { isActive => 
            {
            return (
                    <div>
                        DummyComponent { isActive ? 'тийм' : 'үгүй' }
                        <button onClick={updateIsActive}>toggle</button>
                    </div>
            )}
        }
    </DummyContext.Consumer>
  )
}

export default DummyComponent