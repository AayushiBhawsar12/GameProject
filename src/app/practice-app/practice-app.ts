import { Component } from '@angular/core';



@Component({
  selector: 'app-practice-app',
  templateUrl: './practice-app.html',
  styleUrl: './practice-app.css',
})
export class PracticeApp {

  toggle = false;
  title = 'Aayushi bhawsar';
  displayName:String|number|Boolean ="";

  counter=0;
  name:String|number|Boolean= "Aashu";
  handleButton(a:number, b:number)
  {
    
    console.log('this is a button data');
    console.log(this.name);
    this.secondFuncation();
    console.log('this is a sum' , a+b);
    this.name = true;
    console.log('this is a Name ' , this.name);
  }

 secondFuncation()
 {
    let a = 40;
    let b = 60 ;
    let c = a*b ;
    console.log(c);
 }

 decrementButton()
 {
   console.log('this is a decrementButton');
   this.counter++;
 }
 resetButton()
 {
   console.log('this is a resetButton');
    this.counter=0;
 }
 incrementButton()
 {
  console.log('this is a incrementButton');
  this.counter--;
 }

 handleEvent(event:MouseEvent)
 {
  console.log('this is a event' , event.type);
  console.log('this is a eventdetails' , event);
  console.log('this is a event' , (event.target as Element). className);
 }

handleInput(event:Event)
{
  console.log('this is a input event' , (event.target as HTMLInputElement).value);

}
handleUser(event:Event)
{
  this.name = (event.target as HTMLInputElement).value;
  console.log('this is a input value' , this.name);
}
handleCallButton()
{
  this.displayName = this.name;
  console.log('this is a display ' , this.displayName);
}

buttonEvent()
{
  this.toggle = !this.toggle;
}


}
