import React from 'react'
import { areEqual } from 'utils/areEqual';
import { DummyContext, useDummyContext } from './dummyContext';

function B() {
    console.log('rendered B component')
    const { updateIsActive } = useDummyContext()
  return (
    <DummyContext.Consumer>
      { (isActive ) => <div>B { isActive ? 'заза': 'нөү нөү' }<br/> <button onClick={updateIsActive} className="bg-green-300">toggle</button></div>}
    </DummyContext.Consumer>
  )
}
export const BCached = React.memo(B, areEqual);
export default B