/**
 * OOP FUNDAMENTALS - INHERITANCE
 * 
 * "Extend existing class with new functionality"
 * 
 * Parent class → Child class (reuse + extend)
 * 
 * ✅ STANDALONE - No imports, everything inline
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  INHERITANCE - EXTENDING CLASSES       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Create hierarchy - parent (general) → child (specific)\n");

// ============================================
// PARENT CLASS (General)
// ============================================
console.log("1️⃣  PARENT CLASS\n");

class AnimalInheritance {
  protected name: string;  // Protected = accessible in child classes
  protected age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // Method in parent
  eat(): void {
    console.log(`${this.name} is eating...`);
  }

  sleep(): void {
    console.log(`${this.name} is sleeping...`);
  }

  getInfo(): string {
    return `${this.name} (age: ${this.age})`;
  }
}

// ============================================
// CHILD CLASSES (Specific)
// ============================================
console.log("Parent class: AnimalInheritance\n");

class DogInheritance extends AnimalInheritance {
  private breed: string;

  constructor(name: string, age: number, breed: string) {
    super(name, age); // Call parent constructor
    this.breed = breed;
  }

  // Dog-specific method
  bark(): void {
    console.log(`${this.name} barks: Woof! Woof!`);
  }

  // Override parent method
  eat(): void {
    console.log(`${this.name} eats dog food`);
  }

  getInfo(): string {
    return `${super.getInfo()} - ${this.breed}`;
  }
}

class CatInheritance extends AnimalInheritance {
  private color: string;

  constructor(name: string, age: number, color: string) {
    super(name, age);
    this.color = color;
  }

  // Cat-specific method
  meow(): void {
    console.log(`${this.name} meows: Meow!`);
  }

  // Override parent method
  eat(): void {
    console.log(`${this.name} eats cat food`);
  }

  getInfo(): string {
    return `${super.getInfo()} - ${this.color}`;
  }
}

// ============================================
// USING INHERITANCE
// ============================================
console.log("Child classes: Dog, Cat\n");

const dogInherit = new DogInheritance("Buddy", 3, "Golden Retriever");
const catInherit = new CatInheritance("Whiskers", 2, "Orange");

console.log("Dog:");
console.log(`  Info: ${dogInherit.getInfo()}`);
dogInherit.sleep();
dogInherit.eat();
dogInherit.bark();  // Dog-specific
console.log();

console.log("Cat:");
console.log(`  Info: ${catInherit.getInfo()}`);
catInherit.sleep();
catInherit.eat();
catInherit.meow();  // Cat-specific
console.log();

// ============================================
// INHERITANCE HIERARCHY
// ============================================
console.log("2️⃣  INHERITANCE HIERARCHY:\n");

console.log(`
Animal (Parent)
├── Dog (Child)
│   └─ Inherits: name, age, eat(), sleep(), getInfo()
│   └─ Adds: breed, bark()
│   └─ Overrides: eat()
│
└── Cat (Child)
    └─ Inherits: name, age, eat(), sleep(), getInfo()
    └─ Adds: color, meow()
    └─ Overrides: eat()
`);

// ============================================
// KEY CONCEPTS
// ============================================
console.log("3️⃣  KEY CONCEPTS:\n");

console.log("✓ EXTENDS");
console.log("  └─ 'class Dog extends Animal'");
console.log("  └─ Dog is-a Animal\n");

console.log("✓ PROTECTED");
console.log("  └─ Can access in parent and child");
console.log("  └─ name and age are protected\n");

console.log("✓ SUPER");
console.log("  └─ Call parent's constructor or method");
console.log("  └─ super(name, age) calls parent constructor\n");

console.log("✓ OVERRIDE");
console.log("  └─ Redefine parent method in child");
console.log("  └─ Dog.eat() differs from Animal.eat()\n");

// ============================================
// POLYMORPHISM PREVIEW
// ============================================
console.log("4️⃣  POLYMORPHISM (Preview):\n");

// Use parent type to refer to child
const animals: AnimalInheritance[] = [
  new DogInheritance("Rex", 4, "Labrador"),
  new CatInheritance("Mittens", 1, "Black"),
  new DogInheritance("Max", 2, "Poodle"),
];

console.log("Same method, different behavior:");
for (const animal of animals) {
  animal.eat();  // Different for each child!
}
console.log();

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Q: What is inheritance?");
console.log("   A: Child class extends parent class");
console.log("   └─ Inherits properties and methods\n");

console.log("❓ Q: What's the difference between extend and implement?");
console.log("   A: extend = inherit from class");
console.log("   └─ implement = follow interface\n");

console.log("❓ Q: What does 'super' do?");
console.log("   A: Call parent's method or constructor\n");

console.log("❓ Q: What is method overriding?");
console.log("   A: Redefine parent's method in child");
console.log("   └─ Dog.eat() ≠ Animal.eat()\n");

console.log("❓ Q: Real example?");
console.log("   A: Dog and Cat extend Animal");
console.log("   └─ Both inherit eat(), sleep()");
console.log("   └─ Both override eat() differently\n");

console.log("✅ INHERITANCE SUMMARY");
console.log("   Parent (general) → Child (specific)");
console.log("   Reuse code via extends");
console.log("   Protected = accessible in children");
console.log("   Override parent methods\n");
