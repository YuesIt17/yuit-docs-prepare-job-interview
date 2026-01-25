/**
 * CREATIONAL PATTERNS - INTERVIEW PREP
 * 
 * These patterns handle OBJECT CREATION
 * 
 * 3 Main Patterns:
 * 1. Factory - Creates objects without exposing creation logic
 * 2. Builder - Constructs complex objects step by step
 * 3. Singleton - Ensures only ONE instance of a class exists
 * 
 * ✅ STANDALONE - Simple inline implementations for learning
 */

console.log("\n╔════════════════════════════════════════╗");
console.log("║  CREATIONAL PATTERNS - SIMPLE EXAMPLES  ║");
console.log("╚════════════════════════════════════════╝\n");

// ============================================
// SIMPLE DATA STRUCTURES (for this example)
// ============================================

enum PaymentType { CREDIT_CARD, BANK_TRANSFER, DIGITAL_WALLET }

interface SimplePaymentMethod {
  type: PaymentType;
}

class SimpleCreditCard implements SimplePaymentMethod {
  type = PaymentType.CREDIT_CARD;
  constructor(public number: string, public expiry: string, public cvv: string) {}
}

class SimpleBankTransfer implements SimplePaymentMethod {
  type = PaymentType.BANK_TRANSFER;
  constructor(public accountNumber: string, public routingNumber: string) {}
}

class SimpleDigitalWallet implements SimplePaymentMethod {
  type = PaymentType.DIGITAL_WALLET;
  constructor(public email: string, public provider: string) {}
}

// ============================================
// 1️⃣  FACTORY PATTERN
// ============================================
console.log("1️⃣  FACTORY PATTERN");
console.log("─── Creates objects without exposing HOW they're created\n");

// Simple Factory
class SimplePaymentMethodFactory {
  static create(type: PaymentType, ...args: any[]): SimplePaymentMethod {
    switch (type) {
      case PaymentType.CREDIT_CARD:
        return new SimpleCreditCard(args[0], args[1], args[2]);
      case PaymentType.BANK_TRANSFER:
        return new SimpleBankTransfer(args[0], args[1]);
      case PaymentType.DIGITAL_WALLET:
        return new SimpleDigitalWallet(args[0], args[1]);
    }
  }
}

const creditCard = SimplePaymentMethodFactory.create(
  PaymentType.CREDIT_CARD,
  "4532015112830366",
  "12/25",
  "123"
);

const bankTransfer = SimplePaymentMethodFactory.create(
  PaymentType.BANK_TRANSFER,
  "123456789",
  "987654321"
);

const wallet = SimplePaymentMethodFactory.create(
  PaymentType.DIGITAL_WALLET,
  "user@example.com",
  "Google Pay"
);

console.log("✓ Factory created 3 different payment methods:");
console.log(`  → Credit Card (type=${creditCard.type})`);
console.log(`  → Bank Transfer (type=${bankTransfer.type})`);
console.log(`  → Digital Wallet (type=${wallet.type})\n`);

console.log("ADVANTAGE: If we need to add validation or logging to creation,");
console.log("we change ONLY the factory, not every place that creates payments.\n");

// ============================================
// 2️⃣  BUILDER PATTERN
// ============================================
console.log("2️⃣  BUILDER PATTERN");
console.log("─── Constructs complex objects STEP BY STEP\n");

interface SimpleTransaction {
  amount: number;
  currency: string;
  provider: string;
  paymentMethod: SimplePaymentMethod | null;
  description?: string;
  status: string;
}

class SimpleTransactionBuilder {
  private transaction: SimpleTransaction = {
    amount: 0,
    currency: "USD",
    provider: "STRIPE",
    paymentMethod: null,
    status: "PENDING",
  };

  setAmount(amount: number) {
    this.transaction.amount = amount;
    return this;
  }

  setCurrency(currency: string) {
    this.transaction.currency = currency;
    return this;
  }

  setProvider(provider: string) {
    this.transaction.provider = provider;
    return this;
  }

  setPaymentMethod(method: SimplePaymentMethod) {
    this.transaction.paymentMethod = method;
    return this;
  }

  setDescription(description: string) {
    this.transaction.description = description;
    return this;
  }

  build(): SimpleTransaction {
    return this.transaction;
  }
}

// With builder: Clear, readable, step by step
const transaction = new SimpleTransactionBuilder()
  .setAmount(99.99)                          // Step 1
  .setCurrency("USD")                        // Step 2
  .setProvider("STRIPE")                     // Step 3
  .setPaymentMethod(creditCard)              // Step 4
  .setDescription("Laptop Purchase")         // Step 5
  .build();                                  // DONE!

console.log("✓ Transaction built step-by-step");
console.log(`  → Amount: $${transaction.amount}`);
console.log(`  → Currency: ${transaction.currency}`);
console.log(`  → Provider: ${transaction.provider}`);
console.log(`  → Status: ${transaction.status}\n`);

// ============================================
// 3️⃣  SINGLETON PATTERN
// ============================================
console.log("3️⃣  SINGLETON PATTERN");
console.log("─── Ensures ONLY ONE instance of a class exists globally\n");

class SimplePaymentProviderRegistry {
  private static instance: SimplePaymentProviderRegistry | null = null;

  private constructor() {}

  static getInstance(): SimplePaymentProviderRegistry {
    if (SimplePaymentProviderRegistry.instance === null) {
      SimplePaymentProviderRegistry.instance = new SimplePaymentProviderRegistry();
    }
    return SimplePaymentProviderRegistry.instance;
  }
}

const registry1 = SimplePaymentProviderRegistry.getInstance();
const registry2 = SimplePaymentProviderRegistry.getInstance();
const registry3 = SimplePaymentProviderRegistry.getInstance();

console.log(`✓ registry1 === registry2: ${registry1 === registry2}`);
console.log(`✓ registry2 === registry3: ${registry2 === registry3}`);
console.log("✓ All variables point to THE SAME INSTANCE");
console.log("✓ No matter how many times you call getInstance(), same object\n");

// ============================================
// INTERVIEW QUESTIONS
// ============================================
console.log("╔════════════════════════════════════════╗");
console.log("║  INTERVIEW QUESTIONS TO REMEMBER       ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("❓ Factory Pattern:");
console.log("   Q: Why use Factory instead of 'new'?");
console.log("   A: Factory hides HOW objects are created");
console.log("   → If creation logic changes, only factory changes\n");

console.log("❓ Builder Pattern:");
console.log("   Q: When to use Builder vs constructor?");
console.log("   A: Builder for many optional parameters (>3)");
console.log("   → Makes code readable, prevents parameter confusion\n");

console.log("❓ Singleton Pattern:");
console.log("   Q: Why ensure single instance?");
console.log("   A: One source of truth (registry, logger, config)");
console.log("   → Prevents conflicts from multiple instances\n");

console.log("✅ CREATIONAL PATTERNS SUMMARY");
console.log("   Factory  → Hide creation complexity");
console.log("   Builder  → Build complex objects step-by-step");
console.log("   Singleton → Only ONE instance globally\n");
