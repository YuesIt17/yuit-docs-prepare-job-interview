/**
 * Test Suite - Unit and Integration Tests
 */

import {
  PaymentMethodFactory,
  TransactionBuilder,
  PaymentProviderRegistry,
} from "../oop/patterns/creational";
import {
  CreditCardStrategy,
  TransactionEventManager,
  TransactionLogger,
  EmailNotifier,
  FraudDetector,
} from "../oop/patterns/behavioral";
import { PaymentValidator } from "../solid/solid";
import { PaymentMethodType, Currency, Provider } from "../oop/models";

interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

class TestRunner {
  private results: TestResult[] = [];

  // ============ FACTORY PATTERN TESTS ============

  testPaymentMethodFactory(): void {
    const testName = "PaymentMethodFactory Creation";
    try {
      const creditCard = PaymentMethodFactory.create(
        PaymentMethodType.CREDIT_CARD,
        "4532015112830366",
        "12/25",
        "123",
        "John Doe"
      );

      if (creditCard.type !== PaymentMethodType.CREDIT_CARD) {
        throw new Error("Type mismatch");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testBankTransferFactory(): void {
    const testName = "BankTransfer Factory Creation";
    try {
      const transfer = PaymentMethodFactory.create(
        PaymentMethodType.BANK_TRANSFER,
        "123456789",
        "987654321",
        "Jane Smith"
      );

      if (transfer.type !== PaymentMethodType.BANK_TRANSFER) {
        throw new Error("Type mismatch");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ BUILDER PATTERN TESTS ============

  testTransactionBuilder(): void {
    const testName = "TransactionBuilder Construction";
    try {
      const creditCard = PaymentMethodFactory.create(
        PaymentMethodType.CREDIT_CARD,
        "4532015112830366",
        "12/25",
        "123",
        "John Doe"
      );

      const transaction = new TransactionBuilder()
        .setAmount(99.99)
        .setCurrency(Currency.USD)
        .setProvider(Provider.STRIPE)
        .setPaymentMethod(creditCard)
        .build();

      if (!transaction.id || transaction.amount !== 99.99) {
        throw new Error("Transaction build failed");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testTransactionBuilderValidation(): void {
    const testName = "TransactionBuilder Validation";
    try {
      const builder = new TransactionBuilder();

      // Should throw error - no payment method
      try {
        builder.build();
        throw new Error("Should have thrown error");
      } catch (e) {
        if ((e as any).message !== "Payment method is required") {
          throw e;
        }
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ SINGLETON PATTERN TESTS ============

  testSingletonPattern(): void {
    const testName = "PaymentProviderRegistry Singleton";
    try {
      const registry1 = PaymentProviderRegistry.getInstance();
      const registry2 = PaymentProviderRegistry.getInstance();

      if (registry1 !== registry2) {
        throw new Error("Not singleton");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ PAYMENT METHOD VALIDATION TESTS ============

  testCreditCardValidation(): void {
    const testName = "Credit Card Validation (Luhn)";
    try {
      const validCard = PaymentMethodFactory.create(
        PaymentMethodType.CREDIT_CARD,
        "4532015112830366",
        "12/25",
        "123",
        "John Doe"
      );

      if (!validCard.validate()) {
        throw new Error("Valid card failed validation");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testInvalidCreditCard(): void {
    const testName = "Invalid Credit Card Rejection";
    try {
      const invalidCard = PaymentMethodFactory.create(
        PaymentMethodType.CREDIT_CARD,
        "1234567890123456",
        "12/25",
        "123",
        "John Doe"
      );

      if (invalidCard.validate()) {
        throw new Error("Invalid card passed validation");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testBankTransferValidation(): void {
    const testName = "Bank Transfer Validation";
    try {
      const transfer = PaymentMethodFactory.create(
        PaymentMethodType.BANK_TRANSFER,
        "123456789012345",
        "987654321",
        "Jane Smith"
      );

      if (!transfer.validate()) {
        throw new Error("Valid transfer failed validation");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testDigitalWalletValidation(): void {
    const testName = "Digital Wallet Validation";
    try {
      const wallet = PaymentMethodFactory.create(
        PaymentMethodType.DIGITAL_WALLET,
        "user@example.com",
        "PayPal"
      );

      if (!wallet.validate()) {
        throw new Error("Valid wallet failed validation");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ MASKING TESTS ============

  testPaymentMethodMasking(): void {
    const testName = "Payment Method Data Masking";
    try {
      const creditCard = PaymentMethodFactory.create(
        PaymentMethodType.CREDIT_CARD,
        "4532015112830366",
        "12/25",
        "123",
        "John Doe"
      );

      const masked = creditCard.getMaskedData();

      if (!masked.includes("****")) {
        throw new Error("Card not masked");
      }

      if (!masked.includes("0366")) {
        throw new Error("Last 4 digits missing");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ OBSERVER PATTERN TESTS ============

  testObserverPattern(): void {
    const testName = "Observer Pattern Subscription";
    try {
      const eventManager = new TransactionEventManager();
      const logger = new TransactionLogger();
      const emailNotifier = new EmailNotifier();

      eventManager.subscribe(logger);
      eventManager.subscribe(emailNotifier);

      if (eventManager.getObserverCount() !== 2) {
        throw new Error("Observers not registered");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testObserverUnsubscribe(): void {
    const testName = "Observer Unsubscription";
    try {
      const eventManager = new TransactionEventManager();
      const logger = new TransactionLogger();

      eventManager.subscribe(logger);
      eventManager.unsubscribe(logger);

      if (eventManager.getObserverCount() !== 0) {
        throw new Error("Observer not removed");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ VALIDATOR TESTS ============

  testPaymentValidator(): void {
    const testName = "Payment Amount Validation";
    try {
      const validator = new PaymentValidator();

      if (!validator.validateAmount(99.99)) {
        throw new Error("Valid amount rejected");
      }

      if (validator.validateAmount(0)) {
        throw new Error("Zero amount accepted");
      }

      if (validator.validateAmount(-100)) {
        throw new Error("Negative amount accepted");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  testCurrencyValidation(): void {
    const testName = "Currency Validation";
    try {
      const validator = new PaymentValidator();

      if (!validator.validateCurrency("USD")) {
        throw new Error("Valid currency rejected");
      }

      if (validator.validateCurrency("INVALID")) {
        throw new Error("Invalid currency accepted");
      }

      this.pass(testName);
    } catch (error) {
      this.fail(testName, error);
    }
  }

  // ============ HELPER METHODS ============

  private pass(testName: string): void {
    this.results.push({ name: testName, passed: true });
    console.log(`✓ ${testName}`);
  }

  private fail(testName: string, error: any): void {
    const errorMessage = error instanceof Error ? error.message : String(error);
    this.results.push({
      name: testName,
      passed: false,
      error: errorMessage,
    });
    console.log(`✗ ${testName}: ${errorMessage}`);
  }

  runAll(): void {
    console.log("\n╔═══════════════════════════════════════════╗");
    console.log("║            TEST SUITE                     ║");
    console.log("╚═══════════════════════════════════════════╝\n");

    // Factory Tests
    console.log("─── Factory Pattern Tests ───");
    this.testPaymentMethodFactory();
    this.testBankTransferFactory();

    // Builder Tests
    console.log("\n─── Builder Pattern Tests ───");
    this.testTransactionBuilder();
    this.testTransactionBuilderValidation();

    // Singleton Tests
    console.log("\n─── Singleton Pattern Tests ───");
    this.testSingletonPattern();

    // Validation Tests
    console.log("\n─── Payment Method Validation Tests ───");
    this.testCreditCardValidation();
    this.testInvalidCreditCard();
    this.testBankTransferValidation();
    this.testDigitalWalletValidation();

    // Masking Tests
    console.log("\n─── Data Masking Tests ───");
    this.testPaymentMethodMasking();

    // Observer Tests
    console.log("\n─── Observer Pattern Tests ───");
    this.testObserverPattern();
    this.testObserverUnsubscribe();

    // Validator Tests
    console.log("\n─── Validator Tests ───");
    this.testPaymentValidator();
    this.testCurrencyValidation();

    // Summary
    this.printSummary();
  }

  private printSummary(): void {
    const passed = this.results.filter((r) => r.passed).length;
    const failed = this.results.filter((r) => !r.passed).length;
    const total = this.results.length;

    console.log("\n╔═══════════════════════════════════════════╗");
    console.log("║            TEST SUMMARY                   ║");
    console.log("╠═══════════════════════════════════════════╣");
    console.log(`║ Total:  ${total}                                 ║`);
    console.log(`║ Passed: ${passed} ✓                              ║`);
    console.log(`║ Failed: ${failed}                                 ║`);
    console.log(`║ Pass Rate: ${((passed / total) * 100).toFixed(1)}%                          ║`);
    console.log("╚═══════════════════════════════════════════╝\n");

    if (failed > 0) {
      console.log("Failed Tests:");
      this.results
        .filter((r) => !r.passed)
        .forEach((r) => {
          console.log(`  ✗ ${r.name}: ${r.error}`);
        });
    }
  }
}

// Run tests
const runner = new TestRunner();
runner.runAll();

export default TestRunner;
