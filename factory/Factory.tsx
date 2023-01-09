import React, { FunctionComponent } from 'react'
import A, { ACached } from './A'
import B, { BCached } from './B';
import C, { CCached } from './C';

function Factory(props:any) {

    function isHard( HardComp: FunctionComponent, CachedComp: FunctionComponent ) {
        if(props.hard) return <HardComp {...props.component} />
        return <CachedComp {...props.component} />
    }

  switch(props.component.type){
    case "A": return isHard(A, ACached);
    case "B": return isHard(B, BCached);
    case "C": return isHard(C, CCached);
    default: return <div>Reload ...</div>
  }
}
export default Factory