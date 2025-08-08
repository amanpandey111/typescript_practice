//todo define the type for array of object
// type user={
//     name:string,
//     role:string,
//     email:string
// }

// type UserArray = user[];
// const users : UserArray = [
//     {name:"aman pandey",role:"software engineer",email:"aman@gmail.com"},
//     {name:"shivam pandey",role:"data scientist",email:"shivam@gmail.com"},
// ]
// console.log(users);

interface course{
    description:string,
    enrolled:boolean,
    id:number,
    image:string,
    instructor:string,
    location:string,
    name:string,
    price:number,rating:number,reviewCount:number
}
type course_array=course[]
const users1 : course_array = [
    {
        description:"string",
        enrolled:false,
        id:87,
        image:"string",
        instructor:"string",
        location:"string",
        name:"string",
        price:87,rating:7,reviewCount:76
    }
]
console.log(users1);