// 1 - Looping through an Array


const numbers = [10, 20, 30, 40];

// 1. A) For Loop
for(let i=0; i<numbers.length; i++){
    console.log(numbers[i]);
}

// 1. B) ForEach Loop

numbers.forEach((num) => {
    console.log(num);
})

// 1. C) For of Loop

for( let num of numbers){
    console.log(num);
}

// 1. D) For in Loop

for (let i in numbers){
    console.log(numbers[i]);
}

//2 . Loop through an object

const student = {
  Name: "Bala",
  Age: 21,
  Grade: "A"
};
for (let i in student){
    console.log(i,":", student[i]);
}

//3. Using map

const marks = [50, 60, 70, 80];

const finalMarks = marks.map(mark => mark - 10);
console.log(finalMarks);

//4. Using filter()

const values = [5, 12, 8, 25, 3, 15];

const filterValues = values.filter( value => value >10);
console.log(filterValues);

//5. Using reduce()

const nums = [5, 10, 15, 20];

const total = nums.reduce((sum, num) => sum + num,0);
console.log(total);