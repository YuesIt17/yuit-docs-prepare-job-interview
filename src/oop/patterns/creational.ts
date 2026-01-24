/**
 * CREATIONAL PATTERNS: Factory & Builder
 * Responsible for object creation and complex object construction
 * 
 * @module creational
 * @description Implements Factory Pattern, Builder Pattern, and Singleton Pattern
 * for creating payment entities and orchestrating payment providers
 */

import {
  Provider,
  PaymentMethodType,
  IPaymentMethod,
  CreditCard,
  BankTransfer,
  DigitalWallet,
  Transaction,
  Currency,
  ITransaction,
} from "../models";

/**
 * Payment Method Factory
 * Creational pattern that encapsulates payment method object creation
 * Allows adding new payment methods without modifying existing code
 * 
 * @class PaymentMethodFactory
 * @static
 * @example
 * const card = PaymentMethodFactory.create(
 *   PaymentMethodType.CREDIT_CARD,
 *   "4532015112830366", "12/25", "123", "John Doe"
 * );
 */
export class PaymentMethodFactory {
  /**
   * Creates a payment method instance based on type
   * Factory method that routes to appropriate payment method constructor
   * 
   * @static
   * @param {PaymentMethodType} type - Type of payment method to create
   * @param {...any[]} args - Constructor arguments (varies by type)
   * @returns {IPaymentMethod} Payment method instance
   * @throws {Error} If unknown payment method type is provided
   * 
   * @example
   * // Credit Card
   * const card = PaymentMethodFactory.create(
   *   PaymentMethodType.CREDIT_CARD,
   *   cardNumber, expiryDate, cvv, name
   * );
   * 
   * // Bank Transfer
   * const transfer = PaymentMethodFactory.create(
   *   PaymentMethodType.BANK_TRANSFER,
   *   accountNumber, routingNumber, name
   * );
   */
  static create(type: PaymentMethodType, ...args: any[]): IPaymentMethod {
    switch (type) {
      case PaymentMethodType.CREDIT_CARD:
        return new CreditCard(args[0], args[1], args[2], args[3]);
      case PaymentMethodType.BANK_TRANSFER:
        return new BankTransfer(args[0], args[1], args[2]);
      case PaymentMethodType.DIGITAL_WALLET:
        return new DigitalWallet(args[0], args[1]);
      default:
        throw new Error(`Unknown payment method type: ${type}`);
    }
  }
}

/**
 * Payment Provider Factory
 * Creates payment provider instances for different gateway services
 * Centralizes provider instantiation logic
 * 
 * @class PaymentProviderFactory
 * @static
 * @example
 * const provider = PaymentProviderFactory.create(Provider.STRIPE);
 */
export class PaymentProviderFactory {
  /**
   * Creates a payment provider instance based on provider type
   * Routes to appropriate provider constructor
   * 
   * @static
   * @param {Provider} provider - Payment provider type
   * @returns {any} Provider instance with process() method
   * @throws {Error} If unknown provider type is specified
   */
  static create(provider: Provider): any {
    switch (provider) {
      case Provider.STRIPE:
        return new StripeProvider();
      case Provider.PAYPAL:
        return new PayPalProvider();
      case Provider.SQUARE:
        return new SquareProvider();
      default:
        throw new Error(`Unknown provider: ${provider}`);
    }
  }
}

/**
 * Transaction Builder
 * Builder pattern for constructing complex Transaction objects
 * Provides fluent API for transaction creation with validation
 * 
 * @class TransactionBuilder
 * @description Fluent builder for creating Transaction objects
 * Ensures all required fields are set and validates before building
 * 
 * @example
 * const transaction = new TransactionBuilder()
 *   .setAmount(99.99)
 *   .setCurrency(Currency.USD)
 *   .setProvider(Provider.STRIPE)
 *   .setPaymentMethod(creditCard)
 *   .setDescription("Purchase")
 *   .build();
 */
export class TransactionBuilder {
  /** Transaction amount in dollars */
  private amount: number = 0;
  
  /** Transaction currency */
  private currency: Currency = Currency.USD;
  
  /** Payment provider */
  private provider: Provider = Provider.STRIPE;
  
  /** Payment method */
  private paymentMethod!: IPaymentMethod;
  
  /** Optional transaction description */
  private description?: string;

  /**
   * Sets transaction amount
   * @param {number} amount - Amount in decimal format (must be > 0)
   * @returns {TransactionBuilder} this for method chaining
   */
  setAmount(amount: number): this {
    this.amount = amount;
    return this;
  }

  /**
   * Sets transaction currency
   * @param {Currency} currency - Transaction currency
   * @returns {TransactionBuilder} this for method chaining
   */
  setCurrency(currency: Currency): this {
    this.currency = currency;
    return this;
  }

  /**
   * Sets payment provider
   * @param {Provider} provider - Payment provider (Stripe, PayPal, Square)
   * @returns {TransactionBuilder} this for method chaining
   */
  setProvider(provider: Provider): this {
    this.provider = provider;
    return this;
  }

  /**
   * Sets payment method
   * @param {IPaymentMethod} method - Payment method instance
   * @returns {TransactionBuilder} this for method chaining
   */
  setPaymentMethod(method: IPaymentMethod): this {
    this.paymentMethod = method;
    return this;
  }

  /**
   * Sets transaction description
   * @param {string} description - Human-readable transaction description
   * @returns {TransactionBuilder} this for method chaining
   */
  setDescription(description: string): this {
    this.description = description;
    return this;
  }

  /**
   * Builds and returns the Transaction object
   * Validates all required fields before construction
   * 
   * @returns {ITransaction} Completed transaction object
   * @throws {Error} If payment method is not set or amount is invalid
   */
  build(): ITransaction {
    if (!this.paymentMethod) {
      throw new Error("Payment method is required");
    }
    if (this.amount <= 0) {
      throw new Error("Amount must be greater than 0");
    }

    const id = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    return new Transaction(
      id,
      this.amount,
      this.currency,
      this.provider,
      this.paymentMethod,
      this.description
    );
  }

  /**
   * Resets builder to initial state
   * Allows reusing builder for multiple transactions
   * 
   * @returns {TransactionBuilder} this for method chaining
   */
  reset(): this {
    this.amount = 0;
    this.currency = Currency.USD;
    this.provider = Provider.STRIPE;
    this.paymentMethod = undefined as any;
    this.description = undefined;
    return this;
  }
}

/**
 * Payment Provider Registry
 * Singleton pattern for managing payment provider instances globally
 * Ensures single instance of provider registry across application
 * 
 * @class PaymentProviderRegistry
 * @static
 * @example
 * const registry = PaymentProviderRegistry.getInstance();
 * registry.register(Provider.STRIPE, stripeProvider);
 * const provider = registry.getProvider(Provider.STRIPE);
 */
export class PaymentProviderRegistry {
  /** Singleton instance */
  private static instance: PaymentProviderRegistry;
  
  /** Map of registered providers */
  private providers: Map<Provider, any>;

  /**
   * Private constructor (Singleton)
   * Initialize empty provider map
   */
  private constructor() {
    this.providers = new Map();
  }

  /**
   * Gets or creates singleton instance
   * Ensures only one registry exists throughout application lifetime
   * 
   * @static
   * @returns {PaymentProviderRegistry} Singleton instance
   */
  static getInstance(): PaymentProviderRegistry {
    if (!PaymentProviderRegistry.instance) {
      PaymentProviderRegistry.instance = new PaymentProviderRegistry();
    }
    return PaymentProviderRegistry.instance;
  }

  /**
   * Registers a provider implementation
   * @param {Provider} provider - Provider type
   * @param {any} implementation - Provider implementation
   */
  register(provider: Provider, implementation: any): void {
    this.providers.set(provider, implementation);
  }

  /**
   * Gets provider instance, creating if necessary
   * Lazy initialization of providers
   * 
   * @param {Provider} provider - Provider type
   * @returns {any} Provider instance
   */
  getProvider(provider: Provider): any {
    if (!this.providers.has(provider)) {
      this.providers.set(provider, PaymentProviderFactory.create(provider));
    }
    return this.providers.get(provider);
  }

  /**
   * Gets all registered providers
   * @returns {Map<Provider, any>} Map of all providers
   */
  getAllProviders(): Map<Provider, any> {
    return this.providers;
  }
}

// ============ MOCK PROVIDER IMPLEMENTATIONS ============

/**
 * Stripe payment gateway provider
 * Mock implementation for payment processing via Stripe
 * 
 * @class StripeProvider
 * @private
 */
class StripeProvider {
  /** Provider name */
  name = "Stripe";
  
  /**
   * Process payment with Stripe
   * Mock implementation returns success result
   * 
   * @async
   * @param {any} data - Payment data
   * @returns {Promise<any>} Processing result
   */
  async process(data: any): Promise<any> {
    return {
      success: true,
      transactionId: `stripe_${Date.now()}`,
      message: "Payment processed by Stripe",
      timestamp: new Date(),
    };
  }
}

/**
 * PayPal payment gateway provider
 * Mock implementation for payment processing via PayPal
 * 
 * @class PayPalProvider
 * @private
 */
class PayPalProvider {
  name = "PayPal";
  
  /**
   * Process payment with PayPal
   * Mock implementation returns success result
   * @async
   */
  async process(data: any): Promise<any> {
    return {
      success: true,
      transactionId: `paypal_${Date.now()}`,
      message: "Payment processed by PayPal",
      timestamp: new Date(),
    };
  }
}

/**
 * Square payment gateway provider
 * Mock implementation for payment processing via Square
 * 
 * @class SquareProvider
 * @private
 */
class SquareProvider {
  name = "Square";
  
  /**
   * Process payment with Square
   * Mock implementation returns success result
   * @async
   */
  async process(data: any): Promise<any> {
    return {
      success: true,
      transactionId: `square_${Date.now()}`,
      message: "Payment processed by Square",
      timestamp: new Date(),
    };
  }
}
