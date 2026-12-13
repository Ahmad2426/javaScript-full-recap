
// Lesson 2

//Numbers Methode 

// An integer is a whole number.
const myNumber = 42;
console.log(myNumber);


// A number with a decimal point is a float which refrences the "floating point"
const myFloat = 42.5;
console.log(myFloat);

console.log(myNumber == myFloat);
console.log(myNumber !== myFloat);

console.log(10 === "10");
console.log(10 == "10");

// 0 === false = false
console.log(0 === false);

// 0 == false =true
console.log(0 == false);

// null === undefined = false
// null: نبود عمدی مقدار.
//undefined: مقدار تعریف‌نشده.
console.log(null === undefined);

// null == undefined = true
//null و undefined با عملگر == برابر محسوب می‌شوند.
console.log(null == undefined);


console.log("true = 1, is 1 == true =?", 1 == true);
console.log(1 === true);

// "" == false = true
console.log("qutition = 0 and fale = 0, is 0 == flase =?", "" == false);

// "" === false = false
console.log("qutition = 0 and fale = 0, is 0 == flase =?","" === false);

//"5" == 5 = true
console.log("5" == 5);

//"5" === 5 = false
console.log("5" === 5);

// 2. یک جدول مهم برای یادگیری
//مقدار	تبدیل به عدد
//true =	1
//false	=  0
//"" =	0
//"5" =	5
//"100" =	100


//
const myString = "42.23435 andfadf";
const myString2 = "andfadf 42.23435";

// "42" + 2 = 422
console.log(myString + 2);

// 42 + 2 = 44
console.log(myNumber + 2);

// Number("42") + 2 = 44
console.log(Number(myString) + 2);

// Number("42") === 42 = true
console.log(Number(myString) === myNumber);

// Number("Ahmad") = NaN
// NaN = Not a Number
console.log(Number("Ahmad"));


console.log(Number(false));


console.log(Number(true));



console.log(Number.isInteger(myFloat));


console.log(Number.isInteger(myNumber));


console.log(Number.parseFloat(myString).toFixed(2));
console.log(typeof Number.parseFloat(myString).toFixed(2));
console.log(typeof Number.parseFloat(myString2));


console.log(Number.parseInt(myString));
console.log(Number.parseInt(myString2));


//const myFloat = 42.5;
console.log(myFloat.toString());
console.log(typeof myFloat.toString());

//NaN is an acronym for Not a Number
Number.isNaN()
Number.isNaN("Hello")
console.log(isNaN("Hello"))
console.log(Number.isNaN("Hello"))










//up to 25:05