var a = 12;

//any
let aa;

//unknown
let ab: unknown;
ab = 1;
ab = "hello";
if (typeof ab === "string") {
  console.log(ab.toUpperCase());
}

//interface
interface Person {
  name: string;
  age: number;
}

function printPerson(obj: Person) {}
printPerson({ name: "Aj", age: 30 });

//getter settter

class Demo {
  constructor(public _name: string, public age: number) {}

  get name() {
    return this._name;
  }

  set name(valu: string) {
    this._name = valu;
  }
}

// underscore name ma jaruri 6 nkr method bija name e rakhvi pade
let u1 = new Demo("Aj", 21);
u1.name = "hello";
