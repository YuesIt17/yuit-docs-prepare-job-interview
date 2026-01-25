/**
 * OOP FUNDAMENTALS - CLASSES AND OBJECTS
 * 
 * Class = Blueprint
 * Object = Instance of a class
 * 
 * ✅ STANDALONE - No imports, everything inline
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  CLASSES AND OBJECTS - THE FOUNDATION  ║");
console.log("╚════════════════════════════════════════╝\n");

// ============================================
// BASIC CLASS
// ============================================
console.log("1️⃣  DEFINING A CLASS\n");

class BankAccount {
  // Properties (data)
  accountNumber: string;
  balance: number;
  owner: string;

  // Constructor (initialize)
  constructor(accountNumber: string, owner: string, initialBalance: number) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = initialBalance;
  }

  // Methods (behavior)
  deposit(amount: number): void {
    this.balance += amount;
    console.log(`✓ Deposited $${amount}. New balance: $${this.balance}`);
  }

  withdraw(amount: number): boolean {
    if (amount > this.balance) {
      console.log(`✗ Insufficient funds. Balance: $${this.balance}`);
      return false;
    }
    this.balance -= amount;
    console.log(`✓ Withdrew $${amount}. New balance: $${this.balance}`);
    return true;
  }

  getBalance(): number {
    return this.balance;
  }
}

// ============================================
// CREATING OBJECTS (INSTANCES)
// ============================================
console.log("Creating objects from the class blueprint:\n");

const account1 = new BankAccount("123456", "John Doe", 1000);
console.log(`✓ Created: ${account1.owner}'s account`);
console.log(`  └─ Account #: ${account1.accountNumber}`);
console.log(`  └─ Balance: $${account1.getBalance()}\n`);

const account2 = new BankAccount("789012", "Jane Smith", 500);
console.log(`✓ Created: ${account2.owner}'s account`);
console.log(`  └─ Account #: ${account2.accountNumber}`);
console.log(`  └─ Balance: $${account2.getBalance()}\n`);

// ============================================
// USING OBJECTS
// ============================================
console.log("2️⃣  USING OBJECTS\n");

console.log("Account 1 operations:");
account1.deposit(200);
account1.withdraw(150);
console.log();

console.log("Account 2 operations:");
account2.deposit(300);
account2.withdraw(100);
account2.withdraw(1000); // Fails
console.log();

// ============================================
// KEY CONCEPTS
// ============================================
console.log("3️⃣  KEY CONCEPTS\n");

console.log("✓ Class = Blueprint");
console.log("  └─ BankAccount is a class\n");

console.log("✓ Object = Instance");
console.log("  └─ account1 and account2 are objects\n");

console.log("✓ Properties = Data");
console.log("  └─ accountNumber, balance, owner\n");

console.log("✓ Methods = Behavior");
console.log("  └─ deposit(), withdraw(), getBalance()\n");

console.log("✓ Constructor = Initialization");
console.log("  └─ Called when you use 'new'\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Q: What's the difference between a class and an object?");
console.log("   A: Class is blueprint, object is instance");
console.log("   └─ BankAccount (class) vs account1 (object)\n");

console.log("❓ Q: What is a constructor?");
console.log("   A: Special method called when creating an object");
console.log("   └─ Initializes the object's properties\n");

console.log("❓ Q: What are properties and methods?");
console.log("   A: Properties = data (what object knows)");
console.log("   └─ Methods = behavior (what object does)\n");

console.log("❓ Q: Can you create multiple objects from one class?");
console.log("   A: Yes! Each is independent");
console.log("   └─ account1 and account2 have separate data\n");

console.log("✅ CLASSES AND OBJECTS SUMMARY");
console.log("   Class = Template");
console.log("   Object = Instance of template");
console.log("   Constructor = Initialize");
console.log("   Properties = Data");
console.log("   Methods = Actions\n");
