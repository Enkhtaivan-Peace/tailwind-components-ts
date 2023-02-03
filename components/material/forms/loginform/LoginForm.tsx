import Flex from 'components/ui/flex/Flex'
import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react'
import { validateEmail, validateLettersAndNumbers } from 'utils/regex';

function LoginForm():JSX.Element {
    const [ data, setData ] = useState<any>({});
    const [formErrors, setFormErrors] = useState<any>({ email:null, password: null })
    const [ formInnerState, setFormInnerState ] = useState<any>({ isEnableSubmit: false,  })
   
    function handleChangeEmail( e : ChangeEvent<HTMLInputElement> ) {
        if(validateEmail(e.target.value)) {
            setData((prev: any) => ({ ...prev, [e.target.name] : e.target.value }))
            setFormErrors( { ...formErrors, [e.target.name] : ''} )
        } else {
            setData((prev: any) => ( { ...prev, [e.target.name] : null }))
            setFormErrors( { ...formErrors, [e.target.name] : 'имейл оруулна уу' } )
        }
    }

    function handleChangePassword( e: ChangeEvent<HTMLInputElement>) {
        if( validateLettersAndNumbers(e.target.value) ) {
            setData((prev: any) => ({ ...prev, [e.target.name] : e.target.value }))
            setFormErrors({ ...formErrors, [e.target.name] : ''})
        } else {
            setData((prev: any) => ( { ...prev, [e.target.name] : null }))
            setFormErrors({ ...formErrors, [e.target.name] : 'ийм нууц үг оруулах тохиромжтой биш' })
        }
    }

    console.log('formErrors: ',formErrors)

    function handleSubmit(e: FormEvent<HTMLFormElement> ) {
        e.preventDefault()
        console.log('data,',data)
    }

    useEffect(() => {
        if( !data.email || !data.password ) {
            setFormInnerState( (prev:any) => ( {...prev, isEnableSubmit: false } ))    
        } else {
            setFormInnerState( (prev:any) => ( {...prev, isEnableSubmit: true } ))    
        }
    }, [data])
    
  return (
    <form onSubmit={(e) => handleSubmit(e)}>
        <Flex column gap={10}>
            <h2 className='text-center'>Login form / with onchange validation /</h2>
            <input name='email' type="text" onChange={(e) => handleChangeEmail(e)} />
            <input name="password" type="password" onChange={(e) => handleChangePassword(e)} />
            <button className={`py-2 bg-gray-600 text-white ${ formInnerState.isEnableSubmit ? '': 'disable' }`}>Login</button>
        </Flex>
    </form>
  )
}

export default LoginForm