
/*   Simple object creating method
const student={
  fullname:"sabina",
  marks:78.8,
    printMarks: function (){
        console.log("marks=",this.marks)  // this means student .marks
    },
};
*/

  //   concept of prototype 

/*
   const employee={
    calctax(){
        console.log("the rate of tax is 10%")
    }
   };
      const karanarjun={
        salary:50000
      }
  karanarjun.__proto__ = employee;
  
  */

  // concept of class and object 

/*
  class ToyotoCar{
    start(){
        console.log("start")
    }
    stop(){
        console.log("stop")
    }
    setBrand(brand){
        this.brandname=brand;
    }
  }


  let fortuner=new ToyotoCar;
  fortuner.setBrand("fortuner");
  let lexus=new ToyotoCar;

  */



  //  constructor 


  /*
   class myclass{
    constructor(brand,speed){
        
      console.log("creating a object")
     this.brandname=brand
     this.speedkm=speed
    }
   }

   let fortuner = new myclass("fortuner","10km");

   */

   //inheritance
/*
   class animal{
      eat(){
        console.log("animal eat food")
      }

   }
   class dog extends animal{
      bark(){
        console.log("dog can bark")
      }
   }

   let obj1=new animal;
   let obj2 = new dog;
   */


   // method overriding

   /*
      class animal{
      eat(){
        console.log("animal eat food")
      }

   }
   class dog extends animal{
      eat(){
        console.log("dog can bark")
      }
   }

   let obj1=new animal;
   let obj2 = new dog;
   

   */


   //super keyword  .. // to call the constructor of parent class 


   /*

       class animal{
      constructor(){
            this.names="domestrics"
        console.log("called")
      }
      eat(){
        console.log("animal can eat")
      }

   }
   class dog extends animal{

    constructor(){
        super();
        console.log("called child cons")
    
}
      bark(){
        console.log("dog can bark")
      }
   }

   let obj2 = new dog();
   

   */

   // practice question 


        let Data="secret information";
   class User {
     constructor(name,email){
        this.name=name;
        this.email=this.email;
     }
     viewData(){
        console.log("website data:",Data)
     }
   }

   class Admin extends User{
    editData(){
       Data="some new value " 
    }
    }



   let student1 = new User("ram","ram@gces.com.np");
   let student2 = new User("shyam","shyam@gces.edu.np");
    let student3 = new User("gita","gita@gces.edu.np");
    let admin=new Admin();
   


 
    