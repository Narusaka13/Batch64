// function Hello(name){
// 	return "hello " + name
// }
// console.log(Hello("Narusaka"));

// /// Callback (expresion) Funtion
// const greeting = function(name){
// 	return `Haiiiii, ${name}`
// }

// console.log(greeting("Lafuan"));

// /// Arrow Funtion 
// const greeting1 = (name) =>{
// 	const age = 25 
// 	return (`Say Haiii, ${name}, `, age)
// }
// //simplified
// const greeting2 = name => `Halllloooo, ${name}`

// function callfunction(callback) {
// 	// console.log(callback);
// 	console.log("Memanggil Callback");
// 	callback()

// }

// function sayHello(){
// 	console.log("hello");
// }

// callfunction(sayHello)

////MAP
// const number = [1,2,3,4,5,6]
// const double = []

// for (let i=0; i<number.length; i++){
// 	double.push(number[i]*2)
// }
// console.log(double);
///MAP
const number = [1,2,3,4,5,6]
const doubles = number.map(function(double){
	return double*2
})
console.log(doubles);

//////FILTER

//standar
const even1 = []
for (let i = 0; i<number.length; i++){
	if (number[i]%2===1){
		even1.push(number[i])
	}
}
console.log(even1);

const even2 = number.filter(function(fill){
	return fill %2 ===0
})

console.log(even2);
