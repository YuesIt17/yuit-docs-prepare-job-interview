/**
 * SINGLE RESPONSIBILITY PRINCIPLE (SRP)
 * 
 * "A class should have ONE and ONLY ONE reason to change"
 * 
 * Each class should be responsible for ONLY ONE thing
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  S - SINGLE RESPONSIBILITY PRINCIPLE                  ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Each class has ONE reason to change\n");

// ============================================
// BAD EXAMPLE (Violates SRP)
// ============================================
console.log("❌ BAD - Class doing TOO MUCH:\n");

console.log(`
class BadPaymentService {
  validatePayment(amount: number) { ... }      // Reason 1: Change validation logic
  logTransaction(txn: any) { ... }             // Reason 2: Change logging
  manageProviders(provider: string) { ... }    // Reason 3: Change provider logic
}

Problems:
- 3 reasons to change
- Hard to test (need to mock validation, logging, providers)
- Hard to reuse (can't use just validation without whole class)
- Hard to understand (does too much)
`);

// ============================================
// GOOD EXAMPLE (Follows SRP)
// ============================================
console.log("\n✅ GOOD - Each class has ONE reason to change:\n");

// Class 1: Only validates
class SimpleValidator {
  validateAmount(amount: number): boolean {
    return amount > 0;
  }
}

// Class 2: Only logs
class SimpleTransactionLogger {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

// Class 3: Only manages providers
class SimpleProviderManager {
  private providers: Map<string, any> = new Map();

  register(name: string, config: any): void {
    this.providers.set(name, config);
  }

  getProvider(name: string): any {
    return this.providers.get(name);
  }
}

const validator = new SimpleValidator();
console.log("1. SimpleValidator");
console.log("   └─ Reason to change: Only if validation logic changes");
const isValid = validator.validateAmount(99.99);
console.log(`   └─ Result: $99.99 is valid = ${isValid}\n`);

const logger = new SimpleTransactionLogger();
console.log("2. SimpleTransactionLogger");
console.log("   └─ Reason to change: Only if logging format changes");
logger.log("Transaction completed");
console.log(`   └─ Logged successfully\n`);

const manager = new SimpleProviderManager();
console.log("3. SimpleProviderManager");
console.log("   └─ Reason to change: Only if provider management changes");
manager.register("stripe", { name: "Stripe" });
console.log(`   └─ Registered Stripe provider\n`);

// ============================================
// BENEFITS
// ============================================
console.log("BENEFITS OF SINGLE RESPONSIBILITY:\n");

console.log("✓ Easy to Test");
console.log("  → Test validator alone, logger alone, manager alone\n");

console.log("✓ Easy to Reuse");
console.log("  → Use PaymentValidator in other projects\n");

console.log("✓ Easy to Understand");
console.log("  → Each class does ONE thing clearly\n");

console.log("✓ Easy to Change");
console.log("  → Change logging without touching validation\n");

console.log("✓ Easy to Maintain");
console.log("  → Small, focused classes are easier to maintain\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER                       ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("❓ Q: What is Single Responsibility Principle?");
console.log("   A: Each class should have ONE reason to change\n");

console.log("❓ Q: Why is SRP important?");
console.log("   A: Makes code maintainable, testable, and reusable\n");

console.log("❓ Q: How do you identify SRP violations?");
console.log("   A: If you say 'AND' describing the class:");
console.log("      → 'PaymentService validates AND logs AND manages'\n");
console.log("      → That's 3 responsibilities = SRP violation\n");

console.log("❓ Q: Real-world example?");
console.log("   A: PaymentValidator only validates");
console.log("      TransactionLogger only logs");
console.log("      PaymentProviderManager only manages\n");

console.log("✅ SINGLE RESPONSIBILITY SUMMARY");
console.log("   ONE class = ONE reason to change");
console.log("   Separate concerns into separate classes");
console.log("   Makes code: testable, reusable, maintainable\n");
