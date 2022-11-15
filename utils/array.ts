// deference between two arrays
export function getDifference(array1: Array<any>, array2: Array<any>) {
  return array1.filter((object1) => {
    return !array2.some((object2) => {
      return object1.id === object2.id;
    });
  });
}
