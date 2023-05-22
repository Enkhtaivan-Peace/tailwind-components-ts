import React from 'react'
import { areEqual } from 'utils/areEqual'
import DummyComponent from './DummyComponent'
import { DummyProvider } from './dummyContext'

function A() {
    console.log('rendered A component')
  return (
    <DummyProvider>
      <div>
        A<br/>
        <DummyComponent />
      </div>
    </DummyProvider>
  )
}
export const ACached = React.memo(A, areEqual);
export default A;