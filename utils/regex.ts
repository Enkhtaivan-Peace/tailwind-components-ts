function validateEmail(email:string) : boolean {
    const isValid = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)
    return isValid
}

function validateLettersAndNumbers(str : string ) : boolean {
    return /^[A-Za-z0-9]*$/.test(str);
}

export { validateEmail, validateLettersAndNumbers }
  