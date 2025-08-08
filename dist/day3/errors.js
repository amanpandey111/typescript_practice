"use strict";
//todo 1.Type 'any' is not assignable to type 'never'.
//todo 2.Variable 'my' is used before being assigned.
//! here the problem arises
// var s:string;
// console.log(s);
//! here we solve the problem
// var s:string=""
// console.log(s);
function letmecheck(val) {
    console.log(val);
}
letmecheck(200);
