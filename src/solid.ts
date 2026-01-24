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
} from "./models";
import { IPaymentStrategy } from "./behavioral";
import { PaymentMethodType } from "./models";

// ============ SINGLE RESPONSIBILITY PRINCIPLE ============
// Each class has one reason to change

// Validator - Only responsible for validation logic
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

// Logger - Only responsible for logging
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

// Provider Manager - Only responsible for managing providers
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

export interface IPaymentProcessor2 {
  process(transaction: ITransaction): Promise<IProcessingResult>;
}

// Core processor - closed for modification, extended via decorators
export class BasePaymentProcessor implements IPaymentProcessor2 {
  constructor(private strategy: IPaymentStrategy) {}

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    return this.strategy.process(transaction);
  }
}

// Extension: New processors can be created without modifying existing code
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

export interface IPaymentGateway {
  processPayment(transaction: ITransaction): Promise<IProcessingResult>;
}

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

// Client code - can use any gateway without knowing specifics
export class PaymentProcessor {
  constructor(private gateway: IPaymentGateway) {}

  async pay(transaction: ITransaction): Promise<IProcessingResult> {
    return this.gateway.processPayment(transaction);
  }
}

// ============ INTERFACE SEGREGATION PRINCIPLE ============
// Focused, client-specific interfaces

// Instead of one big interface, multiple focused ones
export interface ICanValidate {
  validate(): boolean;
}

export interface ICanProcess {
  process(): Promise<any>;
}

export interface ICanLog {
  log(message: string): void;
}

export interface ICanNotify {
  notify(message: string): void;
}

// Classes implement only what they need
export class SimpleValidator implements ICanValidate {
  validate(): boolean {
    return true;
  }
}

export class PaymentLog implements ICanLog {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

export class EmailNotification implements ICanNotify {
  notify(message: string): void {
    console.log(`[EMAIL] ${message}`);
  }
}

// ============ DEPENDENCY INVERSION PRINCIPLE ============
// Depend on abstractions, not concretions

// NOT good - depends on concrete class
// export class BadPaymentService {
//   private processor = new StripeProcessor();
// }

// GOOD - depends on abstraction
export class GoodPaymentService {
  private processor: IPaymentGateway;

  constructor(gateway: IPaymentGateway) {
    this.processor = gateway;
  }

  async processPayment(transaction: ITransaction): Promise<IProcessingResult> {
    return this.processor.processPayment(transaction);
  }
}

// Factory to inject dependencies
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
