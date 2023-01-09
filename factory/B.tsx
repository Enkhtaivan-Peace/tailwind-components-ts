import React from 'react'
import { areEqual } from 'utils/areEqual';

function B() {
    console.log('rendered B component')

  return (
    <div>B</div>
  )
}
export const BCached = React.memo(B, areEqual);
export default B