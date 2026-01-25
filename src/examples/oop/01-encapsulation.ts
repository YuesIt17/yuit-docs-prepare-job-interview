/**
 * OOP FUNDAMENTALS - ENCAPSULATION
 * 
 * "Hide internal details, expose only what's necessary"
 * 
 * Use public, private, protected to control access
 * 
 * ✅ STANDALONE - No imports, everything inline
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  ENCAPSULATION - HIDING DETAILS        ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Hide internal implementation, control access\n");

// ============================================
// BAD EXAMPLE (No Encapsulation)
// ============================================
console.log("❌ BAD - No access control:\n");

class BadBankAccountEncap {
  accountNumber: string; // Public (anyone can change)
  balance: number;       // Public (anyone can change!)

  constructor(accountNumber: string, balance: number) {
    this.accountNumber = accountNumber;
    this.balance = balance;
  }
}

const badAccount = new BadBankAccountEncap("123456", 1000);
console.log(`Balance: $${badAccount.balance}`);
badAccount.balance = -5000; // ❌ Can set negative balance!
console.log(`Balance after hack: $${badAccount.balance}`);
console.log("❌ Problem: Anyone can change balance directly\n");

// ============================================
// GOOD EXAMPLE (With Encapsulation)
// ============================================
console.log("✅ GOOD - Encapsulation with access control:\n");

class GoodBankAccount {
  private accountNumber: string;  // PRIVATE - can't access directly
  private balance: number;         // PRIVATE - can't access directly

  constructor(accountNumber: string, balance: number) {
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  // PUBLIC method - only way to deposit
  public deposit(amount: number): void {
    if (amount <= 0) {
      console.log("❌ Amount must be positive");
      return;
    }
    this.balance += amount;
    console.log(`✓ Deposited $${amount}`);
  }

  // PUBLIC method - only way to withdraw
  public withdraw(amount: number): boolean {
    if (amount > this.balance) {
      console.log("❌ Insufficient funds");
      return false;
    }
    this.balance -= amount;
    console.log(`✓ Withdrew $${amount}`);
    return true;
  }

  // PUBLIC method - only way to check balance
  public getBalance(): number {
    return this.balance;
  }

  // PUBLIC method - only way to check account number
  public getAccountNumber(): string {
    return this.accountNumber;
  }
}

const goodAccount = new GoodBankAccount("123456", 1000);
console.log(`Balance: $${goodAccount.getBalance()}`);

// Try to hack it
// goodAccount.balance = -5000;  // ❌ Can't! balance is private
// goodAccount.accountNumber = "999999";  // ❌ Can't! accountNumber is private

console.log("✓ Can only use public methods");
goodAccount.deposit(200);
goodAccount.withdraw(100);
console.log(`Final balance: $${goodAccount.getBalance()}\n`);

// ============================================
// ACCESS LEVELS
// ============================================
console.log("3️⃣  ACCESS LEVELS:\n");

class AccessLevels {
  public publicData = "Anyone can access";           // ✓ Everywhere
  private privateData = "Only inside class";        // ✗ Only in this class
  protected protectedData = "Only in class + child"; // ✓ In subclasses

  public publicMethod() {
    console.log("  └─ Can call from anywhere");
  }

  private privateMethod() {
    console.log("  └─ Only inside class");
  }

  protected protectedMethod() {
    console.log("  └─ Only in class and subclasses");
  }
}

console.log("PUBLIC:");
console.log("  ✓ Access from anywhere");
console.log("  ✓ Part of interface\n");

console.log("PRIVATE:");
console.log("  ✗ Only inside the class");
console.log("  ✓ Hide implementation details\n");

console.log("PROTECTED:");
console.log("  ✗ Not accessible outside");
console.log("  ✓ Accessible in subclasses\n");

// ============================================
// GETTERS AND SETTERS
// ============================================
console.log("4️⃣  GETTERS AND SETTERS\n");

class SmartBankAccountEncap {
  private _balance: number;

  constructor(balance: number) {
    this._balance = balance;
  }

  // GETTER - read access with logic
  get balance(): number {
    return this._balance;
  }

  // SETTER - write access with validation
  set balance(amount: number) {
    if (amount < 0) {
      console.log("❌ Balance cannot be negative");
      return;
    }
    this._balance = amount;
    console.log(`✓ Balance set to $${amount}`);
  }
}

const smartAccount = new SmartBankAccountEncap(1000);
console.log(`Balance: $${smartAccount.balance}`);
smartAccount.balance = 500;    // ✓ Works
smartAccount.balance = -100;   // ❌ Rejected
console.log();

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Q: What is encapsulation?");
console.log("   A: Hide internal details, expose only interface\n");

console.log("❓ Q: Why hide data with private?");
console.log("   A: Prevent invalid states and unauthorized changes\n");

console.log("❓ Q: What are getters/setters for?");
console.log("   A: Add logic to property access");
console.log("   └─ Validate before setting");
console.log("   └─ Compute when getting\n");

console.log("❓ Q: Real example?");
console.log("   A: BankAccount.balance is private");
console.log("   └─ Can't set negative balance directly");
console.log("   └─ Must use deposit() and withdraw()\n");

console.log("✅ ENCAPSULATION SUMMARY");
console.log("   Hide details with PRIVATE");
console.log("   Expose with PUBLIC methods");
console.log("   Control access and validate");
console.log("   Prevent invalid states\n");
