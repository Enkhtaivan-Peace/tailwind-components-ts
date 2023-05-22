export function asyncHandler( callback: Function ):void {
    try {
        callback()
    } catch(e:any ) {
        throw new Error(e)
    }
}