//todo : Array, Tuple, Object

//! Let's practice array type
// var names : string[] = ["akhil","dinesh","harinath","ramesh"]
// var h = [1,2,3,"abc"]
// console.log(names);

//! Let's Practice tuple type
// var t : [number,number,string,number] = [10,20,"thirty",40]
// console.log(t,typeof t);

//! Let's Practice Object type
// var o : object;
// o = {
//     a:"apple",
//     b:"ball",
//     c:"cat"
// }
// console.log(o,typeof o);


// var o : object = {
//     name:"aman pandey",
//     role:"sde"
// }
// console.log(o);


// type myobject = {
//     name:string,
//     role:string,
//     id:number,
// }
// var o : myobject = {
//     name:"anand",
//     role:"marketing intern",
//     id:876
// }
// console.log(o);

interface myobject {
    name:string,
    id:number,
    role:string
}
var o : myobject = {
    id:100,
    role:"graphic designer",
    name:"sidharth shukla"
}
console.log(o);

