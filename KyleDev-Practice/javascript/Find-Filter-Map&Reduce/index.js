// Find
console.log('Find')
let name = ['RJ Kyle', 'Khert', 'Joshua']

const find = name.find(value => value == 'RJ Kyle')
console.log(find)

// array with object
let courses = [
  { course: "IT" }, 
  { course: "IS" }, 
  { course: "CS" }
];
const value = courses[1]['course']
console.log(value)

// use find
const findValue = courses.find(kyle => kyle.course == 'CS')
console.log(findValue);

console.log('Filter')
const filter = name.filter(value => value == 'Khert')
const filterCourse = courses.filter(value => value.course == 'IS')

const Course = courses.filter((value, index) => {
   return index == 2
})
const CourseWay = courses.filter((value, index) => index == 2)

console.log(filter);
console.log(filterCourse);
console.log(Course);
console.log(CourseWay);

// Map is the khert value it will change into Giovan value if the value is equal to Khert
console.log('Map')
const nameMap = name.map(value => {
        if(value == 'Khert'){
  return "Giovan"
        }
        else{
          return value
        }
} )
console.log(nameMap)

const courseMap = courses.map(value => {
        if(value.course == 'IT'){
  return {...value, sectionA: 'ComEng'}
        }
        else{
          return value
        }
} )
console.log(courseMap)

 
console.log('Reduce')
let number = [
  2,
  4,
  6,
  8
]
let sum = number.reduce((accumeValue, currentValue) =>{
  return accumeValue += currentValue
}, 0)

console.log('Total: ', sum)

let nameFriends = [
  'Khert Neil',
  'Angel Mae',
  'Rhea Mae',
  'Joshua'
]
let friendList = nameFriends.reduce((accumeValue, currentValue) =>{
  return [...accumeValue, {Name: currentValue}]
}, [])

console.log('Friend List: ', friendList)






