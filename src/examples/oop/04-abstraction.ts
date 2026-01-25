/**
 * OOP FUNDAMENTALS - ABSTRACTION
 * 
 * "Hide complexity, show only essential features"
 * 
 * Use abstract classes and interfaces
 * 
 * ✅ STANDALONE - No imports, everything inline
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  ABSTRACTION - HIDE COMPLEXITY         ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Hide how something works, show what it does\n");

// ============================================
// BAD EXAMPLE (No Abstraction)
// ============================================
console.log("❌ BAD - Expose all details:\n");

class BadCoffeeMaker {
  heatWater() { console.log("  Heating water to 90°C"); }
  grindBeans() { console.log("  Grinding beans"); }
  brew() { console.log("  Brewing for 30 seconds"); }
  pour() { console.log("  Pouring into cup"); }

  // User must know and do all steps
  makeCoffee() {
    this.heatWater();
    this.grindBeans();
    this.brew();
    this.pour();
  }
}

console.log("User sees all steps:");
const badCoffee = new BadCoffeeMaker();
badCoffee.makeCoffee();
console.log("❌ User must understand all internal steps\n");

// ============================================
// GOOD EXAMPLE (With Abstraction)
// ============================================
console.log("✅ GOOD - Hide details, expose simple interface:\n");

abstract class CoffeeMaker {
  // Protected: only subclasses see this
  protected heatWater() { console.log("  Heating water"); }
  protected grindBeans() { console.log("  Grinding beans"); }
  protected brew() { console.log("  Brewing"); }
  protected pour() { console.log("  Pouring"); }

  // Public: this is all user needs
  public makeCoffee(): void {
    this.heatWater();
    this.grindBeans();
    this.brew();
    this.pour();
  }

  // Abstract method: subclass must implement
  public abstract adjustStrength(): string;
}

class EspressoMaker extends CoffeeMaker {
  public adjustStrength(): string {
    return "Strong";
  }
}

class AmericanoCoffeeMaker extends CoffeeMaker {
  public adjustStrength(): string {
    return "Medium";
  }
}

console.log("User calls one simple method:");
const espresso = new EspressoMaker();
espresso.makeCoffee();
console.log("✓ Details hidden, user sees simple interface\n");

// ============================================
// ABSTRACT CLASS
// ============================================
console.log("2️⃣  ABSTRACT CLASSES:\n");

console.log(`
abstract class CoffeeMaker {
  // Can have concrete methods
  protected heatWater() { ... }
  
  // Must have abstract methods
  abstract adjustStrength(): string;
}

Purpose:
- Can't instantiate abstract class
- Subclasses MUST implement abstract methods
- Share common code (concrete methods)
`);

console.log("Example:");
// const maker = new CoffeeMaker();  // ❌ Can't instantiate abstract
const maker: CoffeeMaker = new EspressoMaker();  // ✓ Use concrete subclass
console.log("✓ Only concrete subclasses can be instantiated\n");

// ============================================
// INTERFACE (PURE ABSTRACTION)
// ============================================
console.log("3️⃣  INTERFACES:\n");

interface Vehicle {
  start(): void;
  stop(): void;
  drive(): void;
}

class Car implements Vehicle {
  start() { console.log("Car engine starts: Vroom!"); }
  stop() { console.log("Car brakes applied"); }
  drive() { console.log("Car driving on road"); }
}

class Boat implements Vehicle {
  start() { console.log("Boat engine starts: Putt putt!"); }
  stop() { console.log("Boat drops anchor"); }
  drive() { console.log("Boat sailing on water"); }
}

console.log("Interface defines contract:");
console.log("  Vehicle = start(), stop(), drive()\n");

console.log("Different implementations:");
const vehicles: Vehicle[] = [new Car(), new Boat()];
for (const vehicle of vehicles) {
  vehicle.start();
  vehicle.drive();
  vehicle.stop();
  console.log();
}

// ============================================
// ABSTRACTION vs ENCAPSULATION
// ============================================
console.log("4️⃣  ABSTRACTION vs ENCAPSULATION:\n");

console.log("ENCAPSULATION:");
console.log("  └─ Hide data (properties)");
console.log("  └─ Use private, protected\n");

console.log("ABSTRACTION:");
console.log("  └─ Hide implementation (complexity)");
console.log("  └─ Use interfaces, abstract classes\n");

console.log("TOGETHER:");
console.log("  └─ Encapsulation: How it stores data");
console.log("  └─ Abstraction: How user interacts with it\n");

// ============================================
// REAL WORLD EXAMPLE
// ============================================
console.log("5️⃣  REAL WORLD - DATABASE:\n");

interface Database {
  connect(): void;
  query(sql: string): any[];
  insert(sql: string): boolean;
  close(): void;
}

class MySQLDatabase implements Database {
  connect() { console.log("Connecting to MySQL..."); }
  query(sql: string) { console.log(`Executing: ${sql}`); return []; }
  insert(sql: string) { console.log(`Inserting: ${sql}`); return true; }
  close() { console.log("MySQL connection closed"); }
}

class PostgresDatabase implements Database {
  connect() { console.log("Connecting to PostgreSQL..."); }
  query(sql: string) { console.log(`Executing: ${sql}`); return []; }
  insert(sql: string) { console.log(`Inserting: ${sql}`); return true; }
  close() { console.log("PostgreSQL connection closed"); }
}

console.log("App works with any database:");
const db: Database = new MySQLDatabase();
db.connect();
db.query("SELECT * FROM users");
db.insert("INSERT INTO users VALUES (...)");
db.close();
console.log("\n✓ Can swap to PostgreSQL without changing app\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Q: What is abstraction?");
console.log("   A: Hide complexity, show only interface\n");

console.log("❓ Q: When to use abstract class vs interface?");
console.log("   A: Abstract class = shared code");
console.log("   └─ Interface = contract only\n");

console.log("❓ Q: What are abstract methods?");
console.log("   A: Methods with no implementation");
console.log("   └─ Subclasses MUST implement them\n");

console.log("❓ Q: Real example?");
console.log("   A: Vehicle interface (start, drive, stop)");
console.log("   └─ Car and Boat implement it differently\n");

console.log("✅ ABSTRACTION SUMMARY");
console.log("   Hide complexity");
console.log("   Show simple interface");
console.log("   Use abstract classes & interfaces");
console.log("   Define what, not how\n");
