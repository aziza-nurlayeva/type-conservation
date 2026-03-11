// type conservetion - bir turdagi ma'lumotni boshqa turga ogirish

// 1. String -> Number
// let num = "123"; // string
console.log(number(num));
console.log(+num);

// parseInt va parseFloat()

let num = '100.9px'
console.log(parseInt(num)); // butun sonlar uchun
console.log(parseFloat(num)); // kasr sonlar uchun


let id = symbol('id');
console.log(number(true)) // 1
console.log(number(false)) // 0
console.log(number(null)) // 0
console.log(number(undefined)) // NaN
console.log(number(1n)) // 1
// console.log(number(id)) // TypeError:   

// number to string
let newNum = 123; //  number
console.log(string(newNum));
console.log(newNum.toString());
console.log('${newNum}'); // template literals

console.log(newNum.toString(32));

//boolean to number
console.log(Boolean('')); // false
console.log(Boolean(' ')); // false
console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(1n)); // true
console.log(Boolean(id)); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true
console.log(!!id); // true


