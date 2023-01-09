import React from 'react'
import { areEqual } from 'utils/areEqual';

function C() {
    console.log('rendered C component')
  return (
    <div>C</div>
  )
}
export const CCached = React.memo(C, areEqual);
export default C