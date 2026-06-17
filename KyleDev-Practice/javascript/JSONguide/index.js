// JSON = (JavaScript Object Notation) dat-interchange format. Used for exchanging data between a server and a web application. JSON files{key:value} OR [value,value2,value3]

// JSON.stringify()= convertsa JSobjectto a JSON string.
//JSON.parse()= converts a JSON a string to a JS object

const jsonNames = `["Batman","Captain","Thor","Spider"]`;
const jsonPerson = `{
  "name":"Batman",
  "age": 59,
  "isEmployed": true,
  "hobbies": "PlayAtNight"
}`;
const jsonPeople = `[
  {
    "name": "Batman",
    "age": 59,
    "isEmployed": true,
    "hobbies": "PlayAtNight"
  },
  {
    "name": "Spider",
    "age": 49,
    "isEmployed": true,
    "hobbies": ["Catch Insects","Save People"]
  }
]`;

const parseData =JSON.parse(jsonPeople);

console.log(parseData);