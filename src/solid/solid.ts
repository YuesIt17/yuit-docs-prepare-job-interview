/**
 * SOLID PRINCIPLES Implementation
 * S - Single Responsibility: Each class has one reason to change
 * O - Open/Closed: Open for extension, closed for modification
 * L - Liskov Substitution: Subtypes are substitutable for base types
 * I - Interface Segregation: Focused, client-specific interfaces
 * D - Dependency Inversion: Depend on abstractions, not concretions
 */

import {
  IPaymentProcessor,
  IProcessingResult,
  ITransaction,
  TransactionStatus,
  IPaymentMethod,
} from "../oop/models";
import { IPaymentStrategy } from "../oop/patterns/behavioral";
import { PaymentMethodType } from "../oop/models";

// ============ SINGLE RESPONSIBILITY PRINCIPLE ============
// Each class has one reason to change

/**
 * Payment Validator - Single Responsibility: Validation
 * Only responsible for validating payment data
 * @class PaymentValidator
 */
export class PaymentValidator {
  validateAmount(amount: number): boolean {
    return amount > 0 && amount < 1000000;
  }

  validateCurrency(currency: string): boolean {
    const validCurrencies = ["USD", "EUR", "GBP", "JPY"];
    return validCurrencies.includes(currency);
  }

  validatePaymentMethod(method: IPaymentMethod): boolean {
    return method.validate();
  }
}

/**
 * Transaction Logger - Single Responsibility: Logging
 * Only responsible for logging transactions
 * @class TransactionLogger
 */
export class TransactionLogger {
  private logs: string[] = [];

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}`;
    this.logs.push(logEntry);
    console.log(logEntry);
  }

  getLogs(): string[] {
    return this.logs;
  }

  clearLogs(): void {
    this.logs = [];
  }
}

/**
 * Payment Provider Manager - Single Responsibility: Provider Management
 * Only responsible for managing payment providers
 * @class PaymentProviderManager
 */
export class PaymentProviderManager {
  private providers: Map<string, any> = new Map();

  register(name: string, provider: any): void {
    this.providers.set(name, provider);
  }

  get(name: string): any {
    return this.providers.get(name);
  }

  getAll(): Map<string, any> {
    return this.providers;
  }
}

// ============ OPEN/CLOSED PRINCIPLE ============
// Open for extension, closed for modification

/**
 * Enhanced Payment Processor Interface
 * @interface IPaymentProcessor2
 */
export interface IPaymentProcessor2 {
  process(transaction: ITransaction): Promise<IProcessingResult>;
}

/**
 * Base Payment Processor
 * Closed for modification, extended via composition
 * @class BasePaymentProcessor
 * @implements {IPaymentProcessor2}
 */
export class BasePaymentProcessor implements IPaymentProcessor2 {
  constructor(private strategy: IPaymentStrategy) {}

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    return this.strategy.process(transaction);
  }
}

/**
 * Enhanced Payment Processor
 * Extension without modifying base - follows Open/Closed principle
 * @class EnhancedPaymentProcessor
 * @implements {IPaymentProcessor2}
 */
export class EnhancedPaymentProcessor implements IPaymentProcessor2 {
  constructor(
    private baseProcessor: BasePaymentProcessor,
    private validator: PaymentValidator
  ) {}

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    // Validate before processing
    if (!this.validator.validateAmount(transaction.amount)) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Invalid amount",
        timestamp: new Date(),
      };
    }

    return this.baseProcessor.process(transaction);
  }
}

// ============ LISKOV SUBSTITUTION PRINCIPLE ============
// Subtypes are substitutable for base types

/**
 * Payment Gateway Interface
 * Contract for all payment gateways
 * @interface IPaymentGateway
 */
export interface IPaymentGateway {
  processPayment(transaction: ITransaction): Promise<IProcessingResult>;
}

/**
 * Stripe Gateway Implementation
 * @class StripeGateway
 * @implements {IPaymentGateway}
 */
export class StripeGateway implements IPaymentGateway {
  async processPayment(transaction: ITransaction): Promise<IProcessingResult> {
    return {
      success: true,
      transactionId: transaction.id,
      message: "Processed by Stripe",
      timestamp: new Date(),
    };
  }
}

/**
 * PayPal Gateway Implementation
 * @class PayPalGateway
 * @implements {IPaymentGateway}
 */
export class PayPalGateway implements IPaymentGateway {
  async processPayment(transaction: ITransaction): Promise<IProcessingResult> {
    return {
      success: true,
      transactionId: transaction.id,
      message: "Processed by PayPal",
      timestamp: new Date(),
    };
  }
}

/**
 * Square Gateway Implementation
 * @class SquareGateway
 * @implements {IPaymentGateway}
 */
export class SquareGateway implements IPaymentGateway {
  async processPayment(transaction: ITransaction): Promise<IProcessingResult> {
    return {
      success: true,
      transactionId: transaction.id,
      message: "Processed by Square",
      timestamp: new Date(),
    };
  }
}

/**
 * Payment Processor
 * Client code - can use any gateway without knowing specifics
 * Demonstrates Liskov Substitution Principle
 * @class PaymentProcessor
 */
export class PaymentProcessor {
  constructor(private gateway: IPaymentGateway) {}

  async pay(transaction: ITransaction): Promise<IProcessingResult> {
    return this.gateway.processPayment(transaction);
  }
}

// ============ INTERFACE SEGREGATION PRINCIPLE ============
// Focused, client-specific interfaces

/**
 * Validation interface - only validation contract
 * @interface ICanValidate
 */
export interface ICanValidate {
  validate(): boolean;
}

/**
 * Processing interface - only processing contract
 * @interface ICanProcess
 */
export interface ICanProcess {
  process(): Promise<any>;
}

/**
 * Logging interface - only logging contract
 * @interface ICanLog
 */
export interface ICanLog {
  log(message: string): void;
}

/**
 * Notification interface - only notification contract
 * @interface ICanNotify
 */
export interface ICanNotify {
  notify(message: string): void;
}

/**
 * Simple Validator
 * Implements only validation interface
 * @class SimpleValidator
 * @implements {ICanValidate}
 */
export class SimpleValidator implements ICanValidate {
  validate(): boolean {
    return true;
  }
}

/**
 * Payment Log
 * Implements only logging interface
 * @class PaymentLog
 * @implements {ICanLog}
 */
export class PaymentLog implements ICanLog {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

/**
 * Email Notification
 * Implements only notification interface
 * @class EmailNotification
 * @implements {ICanNotify}
 */
export class EmailNotification implements ICanNotify {
  notify(message: string): void {
    console.log(`[EMAIL] ${message}`);
  }
}

// ============ DEPENDENCY INVERSION PRINCIPLE ============
// Depend on abstractions, not concretions

/**
 * Good Payment Service
 * Depends on abstraction (IPaymentGateway), not concrete implementation
 * @class GoodPaymentService
 */
export class GoodPaymentService {
  private processor: IPaymentGateway;

  constructor(gateway: IPaymentGateway) {
    this.processor = gateway;
  }

  async processPayment(transaction: ITransaction): Promise<IProcessingResult> {
    return this.processor.processPayment(transaction);
  }
}

/**
 * Payment Service Factory
 * Factory for creating payment services with dependency injection
 * @class PaymentServiceFactory
 * @static
 */
export class PaymentServiceFactory {
  static createService(gatewayType: string): GoodPaymentService {
    let gateway: IPaymentGateway;

    switch (gatewayType) {
      case "stripe":
        gateway = new StripeGateway();
        break;
      case "paypal":
        gateway = new PayPalGateway();
        break;
      case "square":
        gateway = new SquareGateway();
        break;
      default:
        gateway = new StripeGateway();
    }

    return new GoodPaymentService(gateway);
  }
}
