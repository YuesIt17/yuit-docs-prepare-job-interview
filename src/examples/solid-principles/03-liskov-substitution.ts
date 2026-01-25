/**
 * LISKOV SUBSTITUTION PRINCIPLE (LSP)
 * 
 * "Derived classes must be substitutable for their base classes"
 * 
 * If S is a subtype of T, then objects of type S can replace objects of type T
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  L - LISKOV SUBSTITUTION PRINCIPLE                  ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Subtypes must be substitutable for base type\n");

// ============================================
// BAD EXAMPLE (Violates LSP)
// ============================================
console.log("❌ BAD - Subtypes DON'T work the same:\n");

console.log(`
interface PaymentGateway {
  process(amount: number): boolean;
}

class StripeGateway implements PaymentGateway {
  process(amount: number): boolean {
    return amount > 0;  // Normal: requires positive amount
  }
}

class SquareGateway implements PaymentGateway {
  process(amount: number): boolean {
    return amount > 100;  // Different: requires amount > 100
  }
}

Problems:
- Caller can't just substitute one for the other
- SquareGateway has DIFFERENT behavior than expected
- Violates contract of PaymentGateway
- Breaks client code
`);

// ============================================
// GOOD EXAMPLE (Follows LSP)
// ============================================
console.log("\n✅ GOOD - All implementations honor the contract:\n");

interface SimplepaymentGateway {
  process(amount: number): boolean;
}

class SimpleStripeGateway implements SimplepaymentGateway {
  process(amount: number): boolean {
    console.log(`Processing with Stripe: $${amount}`);
    return amount > 0;
  }
}

class SimplePayPalGateway implements SimplepaymentGateway {
  process(amount: number): boolean {
    console.log(`Processing with PayPal: $${amount}`);
    return amount > 0;
  }
}

class SimpleSquareGateway implements SimplepaymentGateway {
  process(amount: number): boolean {
    console.log(`Processing with Square: $${amount}`);
    return amount > 0;
  }
}

// All three gateways can substitute for each other
const gateways: SimplepaymentGateway[] = [
  new SimpleStripeGateway(),
  new SimplePayPalGateway(),
  new SimpleSquareGateway(),
];

console.log("Gateways that follow LSP:\n");

for (const gateway of gateways) {
  console.log(`✓ ${gateway.constructor.name}`);
  console.log(`  └─ Can process $99.99`);
  gateway.process(99.99);
  console.log(`  └─ Works exactly like SimplepaymentGateway contract`);
  console.log(`  └─ Can substitute for any gateway\n`);
}

// ============================================
// KEY POINT
// ============================================
console.log("KEY: ALL three gateways work IDENTICALLY");
console.log("You can swap them without changing client code:\n");

console.log(`
// Can use ANY gateway without changing caller
function processPayment(gateway: IPaymentGateway, txn: ITransaction) {
  return gateway.processPayment(txn);  // Works for Stripe, PayPal, Square
}

const stripe = new StripeGateway();
const paypal = new PayPalGateway();
const square = new SquareGateway();

processPayment(stripe, txn);   // ✓ Works
processPayment(paypal, txn);   // ✓ Works
processPayment(square, txn);   // ✓ Works

All can substitute for each other!
`);

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER                       ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("❓ Q: What is Liskov Substitution Principle?");
console.log("   A: Subtypes must be substitutable for their base type\n");

console.log("❓ Q: How do you ensure LSP?");
console.log("   A: All subclasses honor parent's contract");
console.log("      → Same method signature");
console.log("      → Same behavior expectations");
console.log("      → No unexpected side effects\n");

console.log("❓ Q: What violates LSP?");
console.log("   A: When subclass changes the 'contract':");
console.log("      → PaymentProcessor requires positive amount");
console.log("      → SquareGateway requires amount > 100");
console.log("      → This breaks LSP!\n");

console.log("❓ Q: Real example from your code?");
console.log("   A: StripeGateway, PayPalGateway, SquareGateway");
console.log("      All implement IPaymentGateway identically");
console.log("      Can swap them without changing code\n");

console.log("✅ LISKOV SUBSTITUTION PRINCIPLE SUMMARY");
console.log("   Subtypes must work like base type");
console.log("   Don't surprise the caller");
console.log("   Maintain the contract\n");
