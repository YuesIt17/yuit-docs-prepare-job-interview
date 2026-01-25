/**
 * OPEN/CLOSED PRINCIPLE (OCP)
 * 
 * "Software entities should be OPEN for extension, CLOSED for modification"
 * 
 * Add NEW functionality WITHOUT changing EXISTING code
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  O - OPEN/CLOSED PRINCIPLE                           ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Open for extension, closed for modification\n");

// ============================================
// BAD EXAMPLE (Violates OCP)
// ============================================
console.log("❌ BAD - Have to MODIFY existing code to add features:\n");

console.log(`
class PaymentProcessor {
  process(transaction: any) {
    if (hasValidation) {
      // Validate
    }
    if (hasFraudCheck) {
      // Check fraud
    }
    if (hasLogging) {
      // Log transaction
    }
  }
}

Problems:
- To add new feature, must MODIFY PaymentProcessor
- Every change risks breaking existing code
- More features = more if/else statements
- Not scalable
`);

// ============================================
// GOOD EXAMPLE (Follows OCP)
// ============================================
console.log("\n✅ GOOD - EXTEND with new classes, don't MODIFY existing:\n");

interface SimplePaymentProcessor {
  process(amount: number): number;
}

class BasePaymentProcessor implements SimplePaymentProcessor {
  process(amount: number): number {
    console.log(`Processing: $${amount}`);
    return amount;
  }
}

abstract class PaymentProcessorDecorator implements SimplePaymentProcessor {
  constructor(protected processor: SimplePaymentProcessor) {}
  process(amount: number): number {
    return this.processor.process(amount);
  }
}

class ValidationDecorator extends PaymentProcessorDecorator {
  process(amount: number): number {
    if (amount <= 0) {
      console.log("Validation failed!");
      return 0;
    }
    return super.process(amount);
  }
}

const baseProcessor = new BasePaymentProcessor();
console.log("Base Processor: Can process payments\n");

const enhancedProcessor = new ValidationDecorator(baseProcessor);
console.log("Enhanced Processor: Base + Validation");
console.log("(Added validation WITHOUT modifying BasePaymentProcessor)\n");

// Want to add more features?
console.log("To add MORE features:");
console.log("  ✓ Create new decorator/wrapper class");
console.log("  ✓ Don't modify existing classes");
console.log("  ✓ Stack them: Base → Validation → Logging → Fraud\n");

// ============================================
// REAL EXAMPLE: EXTENDING WITHOUT MODIFYING
// ============================================
console.log("REAL WORLD EXAMPLE:\n");

console.log("START: PaymentProcessor that processes");
console.log("├─ No modification needed\n");

console.log("ADD: Validation (without changing PaymentProcessor)");
console.log("├─ Wrap in EnhancedPaymentProcessor");
console.log("├─ PaymentProcessor is CLOSED for modification");
console.log("├─ System is OPEN for validation extension\n");

console.log("ADD: Logging (without changing either class)");
console.log("├─ Create LoggingDecorator");
console.log("├─ Wrap EnhancedPaymentProcessor");
console.log("├─ CLOSED for modification");
console.log("├─ OPEN for logging extension\n");

console.log("ADD: Fraud Detection (without changing anything)");
console.log("├─ Create FraudDecorator");
console.log("├─ Wrap LoggingDecorator");
console.log("├─ CLOSED for modification");
console.log("├─ OPEN for fraud extension\n");

// ============================================
// BENEFITS
// ============================================
console.log("BENEFITS OF OPEN/CLOSED PRINCIPLE:\n");

console.log("✓ Add Features Without Risk");
console.log("  → Don't modify existing, add new\n");

console.log("✓ Code Reuse");
console.log("  → Base processor works with any decorator\n");

console.log("✓ Maintainability");
console.log("  → Each feature isolated in its own class\n");

console.log("✓ Scalability");
console.log("  → Easy to add 10 more features\n");

console.log("✓ Reduced Bugs");
console.log("  → Existing code unchanged = no new bugs there\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER                       ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("❓ Q: What is Open/Closed Principle?");
console.log("   A: Open for extension, closed for modification\n");

console.log("❓ Q: How do you extend without modifying?");
console.log("   A: Use inheritance or composition");
console.log("      → Decorators, Adapters, Wrappers\n");

console.log("❓ Q: Real example from your experience?");
console.log("   A: PaymentProcessor is base (closed)");
console.log("      EnhancedPaymentProcessor extends it (open)\n");

console.log("❓ Q: What patterns implement OCP?");
console.log("   A: Decorator, Strategy, Template Method\n");

console.log("✅ OPEN/CLOSED PRINCIPLE SUMMARY");
console.log("   CLOSED: Don't modify existing code");
console.log("   OPEN: Extend with new classes");
console.log("   Use decorators/wrappers to add features\n");
