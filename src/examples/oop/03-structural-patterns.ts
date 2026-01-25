/**
 * STRUCTURAL PATTERNS - INTERVIEW PREP
 * 
 * These patterns handle COMPOSITION and relationships
 * between objects
 * 
 * 3 Main Patterns:
 * 1. Decorator - Add responsibilities dynamically
 * 2. Adapter - Make incompatible interfaces work together
 * 3. Facade - Simplified interface for complex system
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  STRUCTURAL PATTERNS - SIMPLE EXAMPLES  ║");
console.log("╚════════════════════════════════════════╝\n");

// ============================================
// SIMPLE DATA STRUCTURES
// ============================================

interface SimplePaymentProcessor {
  process(amount: number): number;
}

class BasePaymentProcessor implements SimplePaymentProcessor {
  process(amount: number): number {
    console.log(`Base: Processing $${amount}`);
    return amount;
  }
}

// ============================================
// 1️⃣  DECORATOR PATTERN
// ============================================
console.log("1️⃣  DECORATOR PATTERN");
console.log("─── ADD responsibilities to objects DYNAMICALLY\n");

abstract class PaymentProcessorDecorator implements SimplePaymentProcessor {
  constructor(protected processor: SimplePaymentProcessor) {}
  process(amount: number): number {
    return this.processor.process(amount);
  }
}

class SimpleFeeDecorator extends PaymentProcessorDecorator {
  private feePercent: number;

  constructor(processor: SimplePaymentProcessor, feePercent: number) {
    super(processor);
    this.feePercent = feePercent;
  }

  process(amount: number): number {
    const withBase = this.processor.process(amount);
    const fee = withBase * (this.feePercent / 100);
    console.log(`SimpleFeeDecorator: Added ${this.feePercent}% fee: +$${fee.toFixed(2)}`);
    return withBase + fee;
  }
}

class SimpleTaxDecorator extends PaymentProcessorDecorator {
  private taxPercent: number;

  constructor(processor: SimplePaymentProcessor, taxPercent: number) {
    super(processor);
    this.taxPercent = taxPercent;
  }

  process(amount: number): number {
    const withBase = this.processor.process(amount);
    const tax = withBase * (this.taxPercent / 100);
    console.log(`SimpleTaxDecorator: Added ${this.taxPercent}% tax: +$${tax.toFixed(2)}`);
    return withBase + tax;
  }
}

class SimpleDiscountDecorator extends PaymentProcessorDecorator {
  private discountPercent: number;

  constructor(processor: SimplePaymentProcessor, discountPercent: number) {
    super(processor);
    this.discountPercent = discountPercent;
  }

  process(amount: number): number {
    const withBase = this.processor.process(amount);
    const discount = withBase * (this.discountPercent / 100);
    console.log(`SimpleDiscountDecorator: Applied ${this.discountPercent}% discount: -$${discount.toFixed(2)}`);
    return withBase - discount;
  }
}

// Stack decorators: base -> fee -> tax -> discount
console.log("Before decoration:");
const baseProcessor = new BasePaymentProcessor();
const result1 = baseProcessor.process(100);
console.log(`Final amount: $${result1.toFixed(2)}\n`);

console.log("After adding Fee + Tax + Discount:");
let processor: SimplePaymentProcessor = new BasePaymentProcessor();
processor = new SimpleFeeDecorator(processor, 2.9);   // 2.9% fee
processor = new SimpleTaxDecorator(processor, 8.5);  // 8.5% tax
processor = new SimpleDiscountDecorator(processor, 10); // 10% discount

const result2 = processor.process(100);
console.log(`Final amount after all decorations: $${result2.toFixed(2)}\n`);

// ============================================
// 2️⃣  ADAPTER PATTERN
// ============================================
console.log("2️⃣  ADAPTER PATTERN");
console.log("─── Make INCOMPATIBLE interfaces work together\n");

// Old legacy system with incompatible interface
interface LegacyPaymentSystem {
  executePayment(amount: number, type: string): boolean;
}

class LegacyStripeSystem implements LegacyPaymentSystem {
  executePayment(amount: number, type: string): boolean {
    console.log(`LegacyStripeSystem: Executing ${type} for $${amount}`);
    return true;
  }
}

// Adapter: Convert old interface to new one
class LegacyAdapter implements SimplePaymentProcessor {
  constructor(private legacySystem: LegacyPaymentSystem) {}

  process(amount: number): number {
    this.legacySystem.executePayment(amount, "payment");
    return amount;
  }
}

const legacyStripe = new LegacyStripeSystem();
const adapter = new LegacyAdapter(legacyStripe);

console.log("✓ Adapter allows old system to work with new interface:");
adapter.process(150);
console.log();

// ============================================
// 3️⃣  FACADE PATTERN
// ============================================
console.log("3️⃣  FACADE PATTERN");
console.log("─── Simplified interface for COMPLEX system\n");

class SimplePaymentFacade {
  private processor: SimplePaymentProcessor;
  private logger: SimplePaymentLogger;

  constructor() {
    this.processor = new BasePaymentProcessor();
    this.logger = new SimplePaymentLogger();
  }

  processPayment(amount: number, method: string): boolean {
    console.log(`Processing ${method} payment...`);
    
    this.logger.logStart(`Payment for $${amount}`);
    const result = this.processor.process(amount);
    this.logger.logEnd(`Completed: $${result.toFixed(2)}`);
    
    return true;
  }
}

class SimplePaymentLogger {
  logStart(message: string) {
    console.log(`[LOG_START] ${message}`);
  }

  logEnd(message: string) {
    console.log(`[LOG_END] ${message}`);
  }
}

const facade = new SimplePaymentFacade();

console.log("✓ Facade hides complexity - just call one method:");
facade.processPayment(200, "credit card");
console.log("✓ User doesn't need to know about processor, logger, etc.\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Decorator Pattern:");
console.log("   Q: Why Decorator instead of inheritance?");
console.log("   A: Decorator: dynamic, composable");
console.log("   → Inheritance: creates rigid class hierarchy\n");

console.log("❓ Adapter Pattern:");
console.log("   Q: When do you use Adapter?");
console.log("   A: When you need to use incompatible interfaces");
console.log("   → Convert old code to work with new code\n");

console.log("❓ Facade Pattern:");
console.log("   Q: What's the benefit of Facade?");
console.log("   A: Hide complexity, provide simple interface");
console.log("   → Users interact with one object instead of many\n");

console.log("✅ STRUCTURAL PATTERNS SUMMARY");
console.log("   Decorator → Add features dynamically");
console.log("   Adapter   → Bridge incompatible interfaces");
console.log("   Facade    → Simplify complex system\n");
