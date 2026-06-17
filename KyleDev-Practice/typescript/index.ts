function addFunction(num1:number, num2:number, showResult:boolean,message: string){
  const result = num1 + num2;
  if(showResult){
      console.table(message + result)
  }else{
    console.table('Show result false')
  }

}
var number1: number;
number1 = 2;
const number2= 2.4;
const showResult= true;
const message= 'Sum is: ';

addFunction(number1, number2, showResult, message);
