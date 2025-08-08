//todo : Advance type -> union, intersection, type alias, enum, literal type

//! union type example
// var studentdata : string | number[] | boolean = "aman pandey"
// studentdata = [10,20,30,40]
// studentdata = false
// console.log(studentdata);

// function unionfunction():string[] | number{
//     let item = 10
//     if(item>6){
//         return ["dinesh","rohith"]
//     }else{
//         return 100
//     }
// }

//! intersection type example
// type a = {name:string}
// type b = {college:string}
// type c = {rollno:number}
// var studentinfo : a&b&c = {
//     name:"aman pandey",
//     college:"jbrec",
//     rollno:89746209832
// }
// console.log(studentinfo);

//! type alias examples

//? primitive type alias
// type a = string
// var name1:a="aman pandey"
// console.log(name1);

//? object type alias
// type user = {
//     name:string,
//     empid:number,
//     ismarried:boolean
// }
// var dineshdata : user = {
//     name:"dinesh",
//     empid:101,
//     ismarried:false
// }

//? function type alias
// type greet = (name:string) => string
// let greetingsToMe : greet = (name) => {
//     return `hello ${name} `
// }
// console.log(greetingsToMe("aman pandey"));

//! Let's Practice "enum" type

// enum myInfo{
//     student="STUDENT",
//     teacher="TEACHER",
//     management="MANAGEMENT",
//     labstaff="LABSTAFF"
// }
// var who:myInfo=myInfo.student
// console.log(who);

// enum Different{
//     up,
//     down,
//     left,
//     right,
//     hy,
//     hello
// }
// let move_1:Different=Different.hello
// console.log(move_1);

// enum statuscode{
//     success=200,
//     notfound=401,
//     servererror=500
// }
// let not : statuscode = statuscode.notfound
// console.log(not);

// enum Direction{
//     up,
//     down,
//     left,
//     right
// }
// function move(direction:number){
//     switch (direction) {
//         case Direction.up:
//             console.log("Moving in Upward Direction");
//             break;
//         case Direction.down:
//             console.log("Moving in Downward Direction");
//             break
//         case Direction.left:
//             console.log("Moving in Left Direction");
//             break
//         case Direction.right:
//             console.log("Moving in right direction");
//             break
//         default:
//             break;
//     }
// }
// move(1)

//! Practicing Literal Type

//? Practicing String Literal Type
type Direction = "Up" | "Down" | "Left" | "Right"
let moving : Direction = "Up"
// moving = "Up"
console.log(moving);