/**
 * OOP FUNDAMENTALS - INTERFACES
 * 
 * "Contract that classes must follow"
 * 
 * Define what methods a class should have
 * 
 * ✅ STANDALONE - No imports, everything inline
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  INTERFACES - DEFINING CONTRACTS       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Interface = Contract that class must follow\n");

// ============================================
// BASIC INTERFACE
// ============================================
console.log("1️⃣  BASIC INTERFACE:\n");

interface AnimalInterface {
  name: string;
  age: number;
  makeSound(): string;
  eat(): void;
}

class DogInterface implements AnimalInterface {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  makeSound(): string {
    return "Woof!";
  }

  eat(): void {
    console.log(`${this.name} eats dog food`);
  }
}

class CatInterface implements AnimalInterface {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  makeSound(): string {
    return "Meow!";
  }

  eat(): void {
    console.log(`${this.name} eats cat food`);
  }
}

const dogInterface = new DogInterface("Buddy", 3);
const catInterface = new CatInterface("Whiskers", 2);

console.log("Classes implement AnimalInterface interface:");
console.log(`✓ Dog: ${dogInterface.name} says ${dogInterface.makeSound()}`);
console.log(`✓ Cat: ${catInterface.name} says ${catInterface.makeSound()}\n`);

// ============================================
// MULTIPLE INTERFACES
// ============================================
console.log("2️⃣  MULTIPLE INTERFACES:\n");

interface Swimmer {
  swim(): void;
}

interface Flyer {
  fly(): void;
}

class Duck implements AnimalInterface, Swimmer, Flyer {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  makeSound(): string { return "Quack!"; }
  eat(): void { console.log(`${this.name} eats bread`); }
  swim(): void { console.log(`${this.name} is swimming`); }
  fly(): void { console.log(`${this.name} is flying`); }
}

const duck = new Duck("Donald", 5);
console.log("Duck implements Animal, Swimmer, and Flyer:");
console.log(`✓ Sound: ${duck.makeSound()}`);
duck.eat();
duck.swim();
duck.fly();
console.log();

// ============================================
// EXTENDING INTERFACES
// ============================================
console.log("3️⃣  EXTENDING INTERFACES:\n");

interface Employee {
  name: string;
  salary: number;
  work(): void;
}

interface Manager extends Employee {
  team: string[];
  managePeople(): void;
}

class TeamManager implements Manager {
  name: string;
  salary: number;
  team: string[];

  constructor(name: string, salary: number, team: string[]) {
    this.name = name;
    this.salary = salary;
    this.team = team;
  }

  work(): void {
    console.log(`${this.name} is working`);
  }

  managePeople(): void {
    console.log(`${this.name} manages ${this.team.length} people`);
  }
}

const manager = new TeamManager("Alice", 100000, ["Bob", "Charlie", "David"]);
console.log("Manager interface extends Employee:");
manager.work();
manager.managePeople();
console.log();

// ============================================
// INTERFACE vs CLASS
// ============================================
console.log("4️⃣  INTERFACE vs CLASS:\n");

console.log("INTERFACE:");
console.log("  └─ Defines contract (what to do)");
console.log("  └─ No implementation");
console.log("  └─ Can extend multiple interfaces\n");

console.log("CLASS:");
console.log("  └─ Implements contract (how to do)");
console.log("  └─ Has implementation");
console.log("  └─ Can extend one class\n");

console.log("TOGETHER:");
console.log("  └─ Interface = requirements");
console.log("  └─ Class = fulfils requirements\n");

// ============================================
// OPTIONAL PROPERTIES
// ============================================
console.log("5️⃣  OPTIONAL PROPERTIES:\n");

interface CarInterface {
  brand: string;
  color: string;
  sunroof?: boolean;  // Optional (?)
  turbo?: boolean;    // Optional (?)
}

class Vehicle1 implements CarInterface {
  brand: string;
  color: string;
  sunroof: boolean;

  constructor(brand: string, color: string, sunroof: boolean) {
    this.brand = brand;
    this.color = color;
    this.sunroof = sunroof;
  }
}

class Vehicle2 implements CarInterface {
  brand: string;
  color: string;

  constructor(brand: string, color: string) {
    this.brand = brand;
    this.color = color;
    // sunroof not required
  }
}

console.log("Optional properties with ?:");
const v1 = new Vehicle1("BMW", "Black", true);
const v2 = new Vehicle2("Toyota", "White");
console.log(`✓ v1 has sunroof: ${v1.sunroof}`);
console.log(`✓ v2 doesn't have sunroof: ok\n`);

// ============================================
// READONLY PROPERTIES
// ============================================
console.log("6️⃣  READONLY PROPERTIES:\n");

interface AccountInterface {
  readonly accountNumber: string;  // Can't change after init
  balance: number;                 // Can change
}

class BankAccountInterface implements AccountInterface {
  readonly accountNumber: string;
  balance: number;

  constructor(accountNumber: string, balance: number) {
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }
}

const account = new BankAccountInterface("123456", 1000);
account.deposit(100);           // ✓ Can change balance
// account.accountNumber = "999";  // ❌ Can't change accountNumber
console.log(`Account #: ${account.accountNumber}`);
console.log(`Balance: $${account.balance}\n`);

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Q: What is an interface?");
console.log("   A: Contract that class must follow\n");

console.log("❓ Q: Can you instantiate an interface?");
console.log("   A: No, only classes that implement it\n");

console.log("❓ Q: Can class implement multiple interfaces?");
console.log("   A: Yes!");
console.log("   └─ class Duck implements Animal, Swimmer, Flyer\n");

console.log("❓ Q: Difference between interface and abstract class?");
console.log("   A: Interface = pure contract");
console.log("   └─ Abstract class = can have implementation\n");

console.log("❓ Q: Real example?");
console.log("   A: Animal interface (makeSound, eat)");
console.log("   └─ Dog and Cat implement it\n");

console.log("✅ INTERFACES SUMMARY");
console.log("   Define contract (what to implement)");
console.log("   Classes implement interface");
console.log("   Provides structure and type safety");
console.log("   Enable loose coupling\n");
