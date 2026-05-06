import add from "./math.mjs";


function twice(num, addFunction){
    let result = addFunction(num) * 2
    console.log(result)

}
twice(5, function(num){
    return num + 6
})


let sayHi=()=>  console.log("hi")
sayHi() ;


let triple=num=>{
    let result = num *2
    console.log(result)
}
triple(5);

let animals = ["dog","cat","fish","elephant","tiger","lion","octopus"];

let text = animals.map(animal=> {
    return "That is " + animal;
})
console.log(text);

let nums = [1,2,3,4,5,6,7];
theNums =  nums.filter((num)=>{
    return num%2 === 0;
})
console.log(theNums);

let red = nums.reduce((prev,current)=>
{
    return prev + current;
})
console.log(red)


fetch('https://jsonplaceholder.typicode.com/todos')
.then((response)=>{
    response.json().then((data)=>{
        console.log(data)
    })
})


console.log(add(2,8))