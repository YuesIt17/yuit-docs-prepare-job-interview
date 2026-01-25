/**
 * DEPENDENCY INVERSION PRINCIPLE (DIP)
 * 
 * "Depend on abstractions, not concretions"
 * 
 * High-level modules should depend on low-level modules through abstractions
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  D - DEPENDENCY INVERSION PRINCIPLE                 ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Depend on abstractions, not concretions\n");

// ============================================
// BAD EXAMPLE (Violates DIP)
// ============================================
console.log("❌ BAD - Depends directly on concrete class:\n");

console.log(`
class BadPaymentService {
  private stripe = new StripeGateway();  // ❌ Hardcoded Stripe
  
  process(txn: ITransaction) {
    return this.stripe.processPayment(txn);
  }
}

Problems:
- Tightly coupled to StripeGateway
- Can't switch to PayPal without modifying BadPaymentService
- Hard to test (can't use mock gateway)
- If Stripe class changes, PaymentService breaks
`);

// ============================================
// GOOD EXAMPLE (Follows DIP)
// ============================================
console.log("\n✅ GOOD - Depends on abstraction (interface):\n");

// Define abstraction first
interface SimpleGateway {
  processPayment(amount: number): boolean;
}

// Concrete implementations depend on abstraction
class SimpleStripeImpl implements SimpleGateway {
  processPayment(amount: number): boolean {
    console.log(`Stripe: Processing $${amount}`);
    return true;
  }
}

class SimplePayPalImpl implements SimpleGateway {
  processPayment(amount: number): boolean {
    console.log(`PayPal: Processing $${amount}`);
    return true;
  }
}

class SimpleSquareImpl implements SimpleGateway {
  processPayment(amount: number): boolean {
    console.log(`Square: Processing $${amount}`);
    return true;
  }
}

// Service depends on abstraction, not concrete classes
class GoodPaymentService {
  constructor(private gateway: SimpleGateway) {}

  process(amount: number): boolean {
    return this.gateway.processPayment(amount);
  }
}

console.log(`
class GoodPaymentService {
  constructor(private gateway: SimpleGateway) {  // ✓ Depends on interface
  }
  
  process(amount: number): boolean {
    return this.gateway.processPayment(amount);
  }
}

Benefits:
- Depends on SimpleGateway (abstraction)
- Can use Stripe, PayPal, or Square
- Easy to test (inject mock gateway)
- Changes to specific gateway don't affect service
`);

// ============================================
// DEMONSTRATION
// ============================================
console.log("\nDEMONSTRATION:\n");

const stripeGateway = new SimpleStripeImpl();
const paypalGateway = new SimplePayPalImpl();
const squareGateway = new SimpleSquareImpl();

const serviceWithStripe = new GoodPaymentService(stripeGateway);
console.log("Service 1: Stripe");
console.log("  ├─ Depends on SimpleGateway");
console.log("  ├─ Injected: StripeImpl");
console.log("  ├─ Can process payments");
serviceWithStripe.process(100);
console.log();

const serviceWithPayPal = new GoodPaymentService(paypalGateway);
console.log("Service 2: PayPal");
console.log("  ├─ Depends on SimpleGateway");
console.log("  ├─ Injected: PayPalImpl");
console.log("  ├─ Can process payments");
serviceWithPayPal.process(100);
console.log();

const serviceWithSquare = new GoodPaymentService(squareGateway);
console.log("Service 3: Square");
console.log("  ├─ Depends on SimpleGateway");
console.log("  ├─ Injected: SquareImpl");
console.log("  ├─ Can process payments");
serviceWithSquare.process(100);
console.log();

// ============================================
// KEY CONCEPT
// ============================================
console.log("KEY CONCEPT: INVERSION OF CONTROL\n");

console.log("BAD (Tightly Coupled):");
console.log("  BadPaymentService creates StripeGateway");
console.log("  └─ BadPaymentService controls the dependency\n");

console.log("GOOD (Loosely Coupled):");
console.log("  GoodPaymentService RECEIVES gateway");
console.log("  └─ Caller (factory) controls the dependency");
console.log("  └─ This is called 'Dependency Injection'\n");

// ============================================
// DEPENDENCY INJECTION METHODS
// ============================================
console.log("3 WAYS TO INJECT DEPENDENCIES:\n");

console.log("1. Constructor Injection (BEST)");
console.log("   new GoodPaymentService(stripeGateway)\n");

console.log("2. Setter Injection");
console.log("   service.setGateway(paypalGateway)\n");

console.log("3. Interface Injection");
console.log("   service.inject(IPaymentGateway, square)\n");

// ============================================
// BENEFITS
// ============================================
console.log("BENEFITS OF DEPENDENCY INVERSION:\n");

console.log("✓ Easy to Change Implementations");
console.log("  → Swap Stripe for PayPal");
console.log("  → PaymentService doesn't change\n");

console.log("✓ Easy to Test");
console.log("  → Inject mock gateway");
console.log("  → Test without real payments\n");

console.log("✓ Loose Coupling");
console.log("  → PaymentService doesn't know about Stripe");
console.log("  → Both depend on IPaymentGateway\n");

console.log("✓ Flexible");
console.log("  → Add new gateway without changing service\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER                       ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("❓ Q: What is Dependency Inversion Principle?");
console.log("   A: Depend on abstractions, not concretions\n");

console.log("❓ Q: What does 'inversion' mean here?");
console.log("   A: Instead of high-level code creating dependencies");
console.log("      → Dependencies are injected from outside\n");

console.log("❓ Q: How is DIP different from Dependency Injection?");
console.log("   A: DIP is the principle (depend on abstractions)");
console.log("      DI is the practice (inject dependencies)\n");

console.log("❓ Q: Real example from your code?");
console.log("   A: GoodPaymentService depends on IPaymentGateway");
console.log("      → Factory injects Stripe, PayPal, or Square");
console.log("      → Service doesn't care which one\n");

console.log("✅ DEPENDENCY INVERSION PRINCIPLE SUMMARY");
console.log("   Depend on abstractions (interfaces)");
console.log("   NOT on concrete classes");
console.log("   Inject dependencies from outside");
console.log("   Enables loose coupling and easy testing\n");
