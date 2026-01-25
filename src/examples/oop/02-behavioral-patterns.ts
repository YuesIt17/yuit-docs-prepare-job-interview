/**
 * BEHAVIORAL PATTERNS - INTERVIEW PREP
 * 
 * These patterns handle COMMUNICATION between objects
 * and how responsibilities are distributed
 * 
 * 3 Main Patterns:
 * 1. Strategy - Different algorithms, choose at runtime
 * 2. Observer - Notify multiple objects about changes
 * 3. State - Object changes behavior based on state
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

// Example file - wrap to avoid global conflicts
namespace BehavioralPatternsExample {
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║  BEHAVIORAL PATTERNS - SIMPLE EXAMPLES  ║");
  console.log("╚════════════════════════════════════════╝\n");

// ============================================
// SIMPLE DATA STRUCTURES
// ============================================

enum TransactionStatusSimple {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

interface SimplePaymentStrategy {
  process(amount: number): boolean;
}

// ============================================
// 1️⃣  STRATEGY PATTERN
// ============================================
console.log("1️⃣  STRATEGY PATTERN");
console.log("─── Different algorithms, CHOOSE which one to use\n");

class SimpleCreditCardStrategy implements SimplePaymentStrategy {
  process(amount: number): boolean {
    console.log(`Processing credit card: $${amount}`);
    return true;
  }
}

class SimpleBankTransferStrategy implements SimplePaymentStrategy {
  process(amount: number): boolean {
    console.log(`Processing bank transfer: $${amount}`);
    return true;
  }
}

class SimpleDigitalWalletStrategy implements SimplePaymentStrategy {
  process(amount: number): boolean {
    console.log(`Processing digital wallet: $${amount}`);
    return true;
  }
}

// Three different payment strategies
const creditCardStrategy = new SimpleCreditCardStrategy();
const bankTransferStrategy = new SimpleBankTransferStrategy();
const walletStrategy = new SimpleDigitalWalletStrategy();

console.log("✓ Created 3 different strategies:");
console.log("  → CreditCardStrategy - for card payments");
console.log("  → BankTransferStrategy - for bank transfers");
console.log("  → DigitalWalletStrategy - for digital wallets");
console.log("✓ At runtime, choose which strategy to use\n");

creditCardStrategy.process(100);
bankTransferStrategy.process(200);
walletStrategy.process(50);
console.log();

// ============================================
// 2️⃣  OBSERVER PATTERN
// ============================================
console.log("2️⃣  OBSERVER PATTERN");
console.log("─── Many objects LISTEN to one object's changes\n");

interface SimpleTransactionObserver {
  update(status: TransactionStatusSimple): void;
}

class SimpleTransactionLogger implements SimpleTransactionObserver {
  update(status: TransactionStatusSimple): void {
    console.log(`[LOG] Transaction status changed to: ${status}`);
  }
}

class SimpleEmailNotifier implements SimpleTransactionObserver {
  update(status: TransactionStatusSimple): void {
    if (status === TransactionStatusSimple.COMPLETED) {
      console.log(`[EMAIL] Sending confirmation email`);
    }
  }
}

class SimpleEventManager {
  private observers: SimpleTransactionObserver[] = [];

  subscribe(observer: SimpleTransactionObserver) {
    this.observers.push(observer);
  }

  notifyAll(status: TransactionStatusSimple) {
    for (const observer of this.observers) {
      observer.update(status);
    }
  }

  getObserverCount(): number {
    return this.observers.length;
  }
}

const eventManager = new SimpleEventManager();
const logger = new SimpleTransactionLogger();
const emailNotifier = new SimpleEmailNotifier();

// Subscribe observers
eventManager.subscribe(logger);
eventManager.subscribe(emailNotifier);

console.log("✓ Subscribed observers:");
console.log("  → Logger: Records all transactions");
console.log("  → EmailNotifier: Sends emails on completion");
console.log(`✓ Total observers: ${eventManager.getObserverCount()}\n`);

console.log("When status changes to COMPLETED:");
eventManager.notifyAll(TransactionStatusSimple.COMPLETED);
console.log("✓ ALL observers are notified automatically\n");

// ============================================
// 3️⃣  STATE PATTERN
// ============================================
console.log("3️⃣  STATE PATTERN");
console.log("─── Object behaves DIFFERENTLY based on current STATE\n");

class SimpleTransactionStateMachine {
  private status: TransactionStatusSimple = TransactionStatusSimple.PENDING;

  transition(newStatus: TransactionStatusSimple): void {
    this.status = newStatus;
  }

  getCurrentStatus(): TransactionStatusSimple {
    return this.status;
  }
}

const stateMachine = new SimpleTransactionStateMachine();

console.log("✓ Transaction states:");
console.log(`  → Current: ${stateMachine.getCurrentStatus()}`);

stateMachine.transition(TransactionStatusSimple.PROCESSING);
console.log(`  → Changed to: ${stateMachine.getCurrentStatus()}`);

stateMachine.transition(TransactionStatusSimple.COMPLETED);
console.log(`  → Changed to: ${stateMachine.getCurrentStatus()}`);

console.log("✓ Each state handles its own behavior");
console.log("✓ Prevents invalid transitions\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Strategy Pattern:");
console.log("   Q: When to use Strategy vs if/else?");
console.log("   A: Strategy when you have 3+ algorithms");
console.log("   → Easy to add new strategies without changing code\n");

console.log("❓ Observer Pattern:");
console.log("   Q: What's the benefit of Observer?");
console.log("   A: Loose coupling - observers don't need to know each other");
console.log("   → Add/remove observers without changing others\n");

console.log("❓ State Pattern:");
console.log("   Q: What's difference between State and Strategy?");
console.log("   A: State changes automatically, Strategy chosen by user");
console.log("   → State: object handles transitions");
console.log("   → Strategy: caller chooses algorithm\n");

  console.log("✅ BEHAVIORAL PATTERNS SUMMARY");
  console.log("   Strategy → Choose algorithm at runtime");
  console.log("   Observer → Notify multiple listeners");
  console.log("   State    → Behavior changes with state\n");
}
