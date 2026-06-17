let obj = {
  name: 'RJ Kyle',
  age: '23',
  gender: 'Male'
}
let obja = {...obj}

console.log('Spread Operator:')
console.log('Spread:',obja)


Object.keys(obj)
console.log(Object.keys(obj))
console.log(Object.values(obj))
console.log(obj)

// ForEach
console.log('forEach:')
Object.keys(obj).forEach(kyle =>{
console.log(`${kyle}:`,obj[kyle])
})

// For Loop
console.log('for loop:')
for(let i = 0; i < Object.keys(obj).length; i++){
   console.log(obj[Object.keys(obj)[i]])
}

// Forlooping in For in
console.log('For IN')
let objKeys = Object.keys(obj)
for(const i in objKeys)
{
  console.log(`${objKeys[i]}:`,obj[objKeys[i]])
}

// Forlooping of For of
console.log('For OF')
let value = Object.keys(obj)
for(const value of objKeys)
{
  console.log(`${value}:`,obj[value])
}
// Forlooping of entries
console.log('For entries')
let entries = Object.entries(obj)
for(const [key, value] of entries)
{
  console.log(`${key}=>${value}`)
}

// Destructured
console.log('Destructured:')
let data = {
   name: 'RJ Kyle',
   age: '23'
}

const name = data.name;
const age = data.age;

console.log(name,age)
// Short Hand
const {named,aged} = data
