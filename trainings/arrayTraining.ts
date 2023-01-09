export let arr1 = ['a','b','c'];
let arr2 = [ 'b', 'c' ];
let arr3 = [ 'c', 'd' ];

type StringArr = Array<string>; 
function checkSubset( parentArray:StringArr, subsetArray:StringArr ){
    return subsetArray.every( (el:string) =>(
        parentArray.includes(el)
    ));
}

checkSubset(arr1, arr2);
checkSubset(arr1, arr3);