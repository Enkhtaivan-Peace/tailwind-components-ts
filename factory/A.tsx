import React from 'react'
import { areEqual } from 'utils/areEqual'
function A() {
    console.log('rendered A component')
  return (
    <div>A</div>
  )
}
export const ACached = React.memo(A, areEqual);
export default A;