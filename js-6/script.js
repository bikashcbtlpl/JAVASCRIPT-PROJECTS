class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(
      "Hi, my name is " + this.name + " and I am " + this.age + " years old."
    );
  }
}

class Student extends Person {
  constructor(name, age, grade) {
    super(name, age); 
    this.grade = grade;
  }

  showGrade() {
    console.log("My grade is " + this.grade);
  }
}

let p1 = new Person("Bikash", 21);
p1.introduce();

let s1 = new Student("Amit", 20, "A");
s1.introduce();  
s1.showGrade(); 
