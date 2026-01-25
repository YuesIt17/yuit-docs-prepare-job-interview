/**
 * INTERFACE SEGREGATION PRINCIPLE (ISP)
 * 
 * "Clients should not be forced to depend on interfaces they do not use"
 * 
 * Split big interfaces into many small, focused ones
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  I - INTERFACE SEGREGATION PRINCIPLE                ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("PRINCIPLE: Don't force clients to use interfaces they don't need\n");

// ============================================
// BAD EXAMPLE (Violates ISP)
// ============================================
console.log("❌ BAD - BIG interface with everything:\n");

console.log(`
interface PaymentService {
  validate(): boolean;        // Not all need this
  process(): Promise<any>;    // Not all need this
  log(message: string): void; // Not all need this
  notify(message: string): void; // Not all need this
}

class Validator implements PaymentService {
  validate() { ... }
  process() { throw new Error("Not needed"); }    // ❌ Forced to implement
  log() { throw new Error("Not needed"); }       // ❌ Forced to implement
  notify() { throw new Error("Not needed"); }    // ❌ Forced to implement
}

Problems:
- Validator forced to implement process, log, notify
- Confusing: validators don't process or log
- Fat interface
- Client can't use just validation
`);

// ============================================
// GOOD EXAMPLE (Follows ISP)
// ============================================
console.log("\n✅ GOOD - Small, focused interfaces:\n");

// Segregated interfaces
interface CanValidate {
  validate(): boolean;
}

interface CanLog {
  log(message: string): void;
}

interface CanNotify {
  notify(message: string): void;
}

// Create focused validators
class SimpleValidator implements CanValidate {
  validate(): boolean {
    return true;
  }
}

const validator = new SimpleValidator();
console.log("SimpleValidator implements CanValidate");
console.log(`├─ Can validate: ${validator.validate()}`);
console.log("├─ NOT forced to: process, log, notify\n");

class SimpleLogger implements CanLog {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

const logger = new SimpleLogger();
console.log("SimpleLogger implements CanLog");
logger.log("Transaction completed");
console.log("├─ Can log: yes");
console.log("├─ NOT forced to: validate, process, notify\n");

class SimpleNotifier implements CanNotify {
  notify(message: string): void {
    console.log(`[NOTIFY] ${message}`);
  }
}

const emailNotifier = new SimpleNotifier();
console.log("SimpleNotifier implements CanNotify");
emailNotifier.notify("Payment failed");
console.log("├─ Can notify: yes");
console.log("├─ NOT forced to: validate, process, log\n");

// ============================================
// THE DIFFERENCE
// ============================================
console.log("INTERFACES COMPARISON:\n");

console.log("BAD (Fat Interface):");
console.log("  interface PaymentService {");
console.log("    validate()");
console.log("    process()");
console.log("    log()");
console.log("    notify()");
console.log("  }");
console.log("  └─ 4 methods, 1 interface = hard to use\n");

console.log("GOOD (Segregated Interfaces):");
console.log("  interface ICanValidate { validate() }");
console.log("  interface ICanProcess { process() }");
console.log("  interface ICanLog { log() }");
console.log("  interface ICanNotify { notify() }");
console.log("  └─ 1 method each, 4 interfaces = use what you need\n");

// ============================================
// REAL WORLD BENEFIT
// ============================================
console.log("REAL WORLD SCENARIO:\n");

console.log("Validator class:");
console.log("  implements ICanValidate");
console.log("  └─ Only needs validate() method\n");

console.log("Logger class:");
console.log("  implements ICanLog");
console.log("  └─ Only needs log() method\n");

console.log("Notifier class:");
console.log("  implements ICanNotify");
console.log("  └─ Only needs notify() method\n");

console.log("Processor class:");
console.log("  implements ICanValidate, ICanLog, ICanNotify");
console.log("  └─ Can combine multiple interfaces as needed\n");

// ============================================
// BENEFITS
// ============================================
console.log("BENEFITS OF INTERFACE SEGREGATION:\n");

console.log("✓ Classes don't have unused methods");
console.log("  → No dummy/throw implementations\n");

console.log("✓ Clear responsibility");
console.log("  → ICanValidate means: validates");
console.log("  → ICanLog means: logs\n");

console.log("✓ Easy to combine");
console.log("  → Implement multiple small interfaces\n");

console.log("✓ Flexible");
console.log("  → Use only what you need\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER                       ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("❓ Q: What is Interface Segregation Principle?");
console.log("   A: Don't force clients to use interfaces they don't need\n");

console.log("❓ Q: What's wrong with fat interfaces?");
console.log("   A: Classes forced to implement unused methods");
console.log("      → Confusing what class actually does");
console.log("      → Dummy implementations\n");

console.log("❓ Q: How do you segregate interfaces?");
console.log("   A: Split into smaller, focused interfaces");
console.log("      → ICanValidate, ICanLog, ICanNotify\n");

console.log("❓ Q: Can you implement multiple interfaces?");
console.log("   A: Yes! That's the power of segregation");
console.log("      → PaymentProcessor can be:");
console.log("      → ICanValidate & ICanLog & ICanNotify\n");

console.log("✅ INTERFACE SEGREGATION PRINCIPLE SUMMARY");
console.log("   Split big interfaces into small ones");
console.log("   One interface = one responsibility");
console.log("   Classes implement only what they need\n");
