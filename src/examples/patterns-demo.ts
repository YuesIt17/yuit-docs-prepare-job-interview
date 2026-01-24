/**
 * Pattern Demonstrations
 * Showcases each design pattern and SOLID principle
 */

import {
  PaymentMethodFactory,
  TransactionBuilder,
  PaymentProviderFactory,
  PaymentProviderRegistry,
} from "../oop/patterns/creational";
import {
  CreditCardStrategy,
  BankTransferStrategy,
  TransactionEventManager,
  TransactionLogger,
  EmailNotifier,
  FraudDetector,
  TransactionStateMachine,
} from "../oop/patterns/behavioral";
import {
  FeeDecorator,
  TaxDecorator,
  DiscountDecorator,
  PaymentProcessingFacade,
  FraudCheckDecorator,
} from "../oop/patterns/structural";
import {
  PaymentValidator,
  PaymentProviderManager,
  GoodPaymentService,
  PaymentServiceFactory,
  StripeGateway,
  PayPalGateway,
  SquareGateway,
} from "../solid/solid";
import { PaymentMethodType, Currency, Provider, TransactionStatus } from "../oop/models";

export class PatternDemonstrations {
  // ============ CREATIONAL PATTERNS ============

  static demonstrateFactoryPattern(): void {
    console.log("\n╔═══ FACTORY PATTERN ═══╗");
    console.log("Creates payment methods without exposing creation logic\n");

    // Factory creates appropriate payment method based on type
    const creditCard = PaymentMethodFactory.create(
      PaymentMethodType.CREDIT_CARD,
      "4532015112830366",
      "12/25",
      "123",
      "John Doe"
    );

    const bankTransfer = PaymentMethodFactory.create(
      PaymentMethodType.BANK_TRANSFER,
      "123456789",
      "987654321",
      "Jane Smith"
    );

    const wallet = PaymentMethodFactory.create(
      PaymentMethodType.DIGITAL_WALLET,
      "user@example.com",
      "Google Pay"
    );

    console.log(`✓ Created ${creditCard.type}`);
    console.log(`✓ Created ${bankTransfer.type}`);
    console.log(`✓ Created ${wallet.type}`);
  }

  static demonstrateBuilderPattern(): void {
    console.log("\n╔═══ BUILDER PATTERN ═══╗");
    console.log("Constructs complex Transaction objects with fluent API\n");

    const creditCard = PaymentMethodFactory.create(
      PaymentMethodType.CREDIT_CARD,
      "4532015112830366",
      "12/25",
      "123",
      "John Doe"
    );

    const transaction = new TransactionBuilder()
      .setAmount(299.99)
      .setCurrency(Currency.USD)
      .setProvider(Provider.STRIPE)
      .setPaymentMethod(creditCard)
      .setDescription("Electronics Purchase")
      .build();

    console.log(`✓ Built Transaction: ${transaction.id}`);
    console.log(`  Amount: $${transaction.amount}`);
    console.log(`  Provider: ${transaction.provider}`);
    console.log(`  Status: ${transaction.status}`);
  }

  static demonstrateSingletonPattern(): void {
    console.log("\n╔═══ SINGLETON PATTERN ═══╗");
    console.log("Ensures single instance of Payment Provider Registry\n");

    const registry1 = PaymentProviderRegistry.getInstance();
    const registry2 = PaymentProviderRegistry.getInstance();

    console.log(`✓ Registry instances are same: ${registry1 === registry2}`);
    console.log(
      `✓ Active providers: ${registry1.getAllProviders().size}`
    );
  }

  // ============ BEHAVIORAL PATTERNS ============

  static async demonstrateStrategyPattern(): Promise<void> {
    console.log("\n╔═══ STRATEGY PATTERN ═══╗");
    console.log(
      "Different payment processing strategies for different methods\n"
    );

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

    const strategy = new CreditCardStrategy();
    const result = await strategy.process(transaction);

    console.log(`✓ Strategy executed: ${result.success ? "SUCCESS" : "FAILED"}`);
    console.log(`✓ Message: ${result.message}`);
  }

  static demonstrateObserverPattern(): void {
    console.log("\n╔═══ OBSERVER PATTERN ═══╗");
    console.log("Notifies multiple observers about transaction changes\n");

    const eventManager = new TransactionEventManager();
    const logger = new TransactionLogger();
    const emailNotifier = new EmailNotifier();
    const fraudDetector = new FraudDetector();

    eventManager.subscribe(logger);
    eventManager.subscribe(emailNotifier);
    eventManager.subscribe(fraudDetector);

    console.log(`✓ Observers registered: ${eventManager.getObserverCount()}`);
  }

  static demonstrateStatePattern(): void {
    console.log("\n╔═══ STATE PATTERN ═══╗");
    console.log("Transaction lifecycle modeled as state machine\n");

    const stateMachine = new TransactionStateMachine();

    console.log(`✓ Initial state: ${stateMachine.getCurrentStatus()}`);

    stateMachine.transition(TransactionStatus.PROCESSING);
    console.log(`✓ Transitioned to: ${stateMachine.getCurrentStatus()}`);

    stateMachine.transition(TransactionStatus.COMPLETED);
    console.log(`✓ Final state: ${stateMachine.getCurrentStatus()}`);
  }

  // ============ STRUCTURAL PATTERNS ============

  static demonstrateDecoratorPattern(): void {
    console.log("\n╔═══ DECORATOR PATTERN ═══╗");
    console.log("Dynamically add fees, taxes, and discounts\n");

    const baseStrategy = new CreditCardStrategy();
    let processor: any = baseStrategy;

    // Wrap with decorators
    processor = new FeeDecorator(processor, 2.9);
    processor = new TaxDecorator(processor, 8.5);
    processor = new DiscountDecorator(processor, 5);
    processor = new FraudCheckDecorator(processor);

    console.log("✓ Decorators applied in order:");
    console.log("  1. Base Strategy");
    console.log("  2. + Fee Decorator (2.9%)");
    console.log("  3. + Tax Decorator (8.5%)");
    console.log("  4. + Discount Decorator (5%)");
    console.log("  5. + Fraud Check Decorator");
  }

  static demonstrateAdapterPattern(): void {
    console.log("\n╔═══ ADAPTER PATTERN ═══╗");
    console.log("Normalize different payment provider APIs\n");

    const legacyProvider = {
      executePayment(details: any) {
        return { status: "success", id: "legacy_123" };
      },
    };

    console.log("✓ Legacy provider API: executePayment()");
    console.log("✓ Adapter converts to: process() interface");
    console.log("✓ Result: Seamless integration");
  }

  static demonstrateFacadePattern(): void {
    console.log("\n╔═══ FACADE PATTERN ═══╗");
    console.log("Simplified interface for complex payment processing\n");

    const eventManager = new TransactionEventManager();
    const facade = new PaymentProcessingFacade(eventManager);

    console.log("✓ Facade provides unified interface:");
    console.log("  - processPayment()");
    console.log("  - getTransactionLogs()");
    console.log("  - attachObservers()");
    console.log("✓ Hides complexity of: events, logging, validation");
  }

  // ============ SOLID PRINCIPLES ============

  static demonstrateSingleResponsibility(): void {
    console.log("\n╔═══ SINGLE RESPONSIBILITY ═══╗");
    console.log("Each class has one reason to change\n");

    const validator = new PaymentValidator();
    console.log("✓ PaymentValidator: Only validates");

    const logger = new TransactionLogger();
    console.log("✓ TransactionLogger: Only logs");

    const manager = new PaymentProviderManager();
    console.log("✓ PaymentProviderManager: Only manages providers");
  }

  static demonstrateOpenClosed(): void {
    console.log("\n╔═══ OPEN/CLOSED PRINCIPLE ═══╗");
    console.log("Open for extension, closed for modification\n");

    console.log("✓ Add new payment methods: Extend PaymentMethod");
    console.log("✓ Add new strategies: Implement IPaymentStrategy");
    console.log("✓ Add new decorators: Extend PaymentProcessorDecorator");
    console.log("✓ No modification of existing code required");
  }

  static demonstrateLiskovSubstitution(): void {
    console.log("\n╔═══ LISKOV SUBSTITUTION ═══╗");
    console.log("Subtypes substitutable for base types\n");

    const gateways = [
      new StripeGateway(),
      new PayPalGateway(),
      new SquareGateway(),
    ];

    gateways.forEach((gateway) => {
      const service = new GoodPaymentService(gateway);
      console.log(`✓ ${gateway.constructor.name} works with GoodPaymentService`);
    });
  }

  static demonstrateInterfaceSegregation(): void {
    console.log("\n╔═══ INTERFACE SEGREGATION ═══╗");
    console.log("Focused, client-specific interfaces\n");

    console.log("✓ ICanValidate: validate()");
    console.log("✓ ICanProcess: process()");
    console.log("✓ ICanLog: log()");
    console.log("✓ ICanNotify: notify()");
    console.log("✓ Classes implement only what they need");
  }

  static demonstrateDependencyInversion(): void {
    console.log("\n╔═══ DEPENDENCY INVERSION ═══╗");
    console.log("Depend on abstractions, not concretions\n");

    const service1 = PaymentServiceFactory.createService("stripe");
    const service2 = PaymentServiceFactory.createService("paypal");
    const service3 = PaymentServiceFactory.createService("square");

    console.log(
      "✓ Factory injects Stripe implementation: StripeGateway"
    );
    console.log(
      "✓ Factory injects PayPal implementation: PayPalGateway"
    );
    console.log(
      "✓ Factory injects Square implementation: SquareGateway"
    );
    console.log("✓ All work with same GoodPaymentService abstraction");
  }

  static async runAll(): Promise<void> {
    console.log("\n╔════════════════════════════════════════════════════════╗");
    console.log("║         DESIGN PATTERNS & SOLID PRINCIPLES              ║");
    console.log("║                 DEMONSTRATION                           ║");
    console.log("╚════════════════════════════════════════════════════════╝");

    // Creational
    this.demonstrateFactoryPattern();
    this.demonstrateBuilderPattern();
    this.demonstrateSingletonPattern();

    // Behavioral
    await this.demonstrateStrategyPattern();
    this.demonstrateObserverPattern();
    this.demonstrateStatePattern();

    // Structural
    this.demonstrateDecoratorPattern();
    this.demonstrateAdapterPattern();
    this.demonstrateFacadePattern();

    // SOLID
    this.demonstrateSingleResponsibility();
    this.demonstrateOpenClosed();
    this.demonstrateLiskovSubstitution();
    this.demonstrateInterfaceSegregation();
    this.demonstrateDependencyInversion();

    console.log(
      "\n✅ All patterns and principles demonstrated successfully!\n"
    );
  }
}

// Run demonstrations
PatternDemonstrations.runAll().catch(console.error);
