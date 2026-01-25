/**
 * OOP FUNDAMENTALS - POLYMORPHISM
 * 
 * "One interface, many implementations"
 * 
 * Same method, different behavior based on object type
 * 
 * ✅ STANDALONE - No imports, everything inline
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  POLYMORPHISM - MANY FORMS            ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Same method, different behavior per class\n");

// ============================================
// PARENT CLASS
// ============================================
console.log("1️⃣  PARENT CLASS:\n");

class Shape {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  // Method to override in children
  getArea(): number {
    return 0;
  }

  describe(): string {
    return `${this.name} has area: ${this.getArea()}`;
  }
}

// ============================================
// CHILD CLASSES (Different implementations)
// ============================================
console.log("Child classes with different getArea():\n");

class Circle extends Shape {
  private radius: number;

  constructor(radius: number) {
    super("Circle");
    this.radius = radius;
  }

  // Different implementation
  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }

  // Different implementation
  getArea(): number {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  private base: number;
  private height: number;

  constructor(base: number, height: number) {
    super("Triangle");
    this.base = base;
    this.height = height;
  }

  // Different implementation
  getArea(): number {
    return (this.base * this.height) / 2;
  }
}

// ============================================
// POLYMORPHISM IN ACTION
// ============================================
console.log("2️⃣  SAME METHOD, DIFFERENT BEHAVIOR:\n");

const shapes: Shape[] = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 4),
];

console.log("Calling getArea() on different shapes:\n");
for (const shape of shapes) {
  console.log(`✓ ${shape.describe()}`);
}
console.log();

// ============================================
// COMPILE-TIME VS RUNTIME
// ============================================
console.log("3️⃣  COMPILE-TIME vs RUNTIME:\n");

console.log("Compile-time (TypeScript):");
console.log("  shapes[0] is of type 'Shape'");
console.log("  ✓ Can call getArea() (Shape has it)\n");

console.log("Runtime (JavaScript):");
console.log("  shapes[0] is actually a 'Circle'");
console.log("  ✓ Executes Circle's getArea()\n");

console.log("This is called 'Dynamic Dispatch'\n");

// ============================================
// BENEFITS
// ============================================
console.log("4️⃣  BENEFITS:\n");

console.log("✓ Write Once, Use Many");
console.log("  └─ Loop works with any Shape\n");

console.log("✓ Extensible");
console.log("  └─ Add new Shape without changing loop\n");

console.log("✓ Flexible");
console.log("  └─ Same interface, different behavior\n");

console.log("✓ Maintainable");
console.log("  └─ Each shape handles its own logic\n");

// ============================================
// REAL WORLD EXAMPLE
// ============================================
console.log("5️⃣  REAL WORLD - PAYMENT PROCESSORS:\n");

class PaymentProcessor {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  process(amount: number): boolean {
    console.log(`Processing with ${this.name}`);
    return true;
  }
}

class StripeProcessor extends PaymentProcessor {
  constructor() {
    super("Stripe");
  }

  process(amount: number): boolean {
    console.log(`${this.name}: Processing $${amount} with API key...`);
    return true;
  }
}

class PayPalProcessor extends PaymentProcessor {
  constructor() {
    super("PayPal");
  }

  process(amount: number): boolean {
    console.log(`${this.name}: Processing $${amount} with OAuth token...`);
    return true;
  }
}

class SquareProcessor extends PaymentProcessor {
  constructor() {
    super("Square");
  }

  process(amount: number): boolean {
    console.log(`${this.name}: Processing $${amount} with merchant ID...`);
    return true;
  }
}

const processors: PaymentProcessor[] = [
  new StripeProcessor(),
  new PayPalProcessor(),
  new SquareProcessor(),
];

console.log("Process $100 with different gateways:\n");
for (const processor of processors) {
  processor.process(100);
}
console.log();

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Q: What is polymorphism?");
console.log("   A: One interface, many implementations\n");

console.log("❓ Q: How does polymorphism work?");
console.log("   A: Child classes override parent method");
console.log("   └─ At runtime, correct version executes\n");

console.log("❓ Q: What's dynamic dispatch?");
console.log("   A: Runtime chooses which method to call");
console.log("   └─ Based on actual object type\n");

console.log("❓ Q: Real example?");
console.log("   A: Shape.getArea() called 3 different ways");
console.log("   └─ Circle: PI * r²");
console.log("   └─ Rectangle: w * h");
console.log("   └─ Triangle: (b * h) / 2\n");

console.log("✅ POLYMORPHISM SUMMARY");
console.log("   Same method, different behavior");
console.log("   Override parent method in children");
console.log("   Runtime selects correct version");
console.log("   Enables flexible, extensible code\n");
