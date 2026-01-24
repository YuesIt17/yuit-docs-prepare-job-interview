/**
 * STRUCTURAL PATTERNS: Decorator, Adapter, Facade
 * Handle object composition and relationships
 * 
 * @module structural
 * @description Implements Decorator Pattern for dynamic responsibility addition,
 * Adapter Pattern for API normalization, and Facade Pattern for simplified interface
 */

import {
  IPaymentProcessor,
  IProcessingResult,
  ITransaction,
  PaymentMethodType,
} from "../models";
import { IPaymentStrategy } from "./behavioral";

/**
 * Payment Processor Decorator (Abstract)
 * Decorator pattern base class for wrapping payment processors
 * Provides foundation for adding responsibilities dynamically (fees, taxes, discounts)
 * 
 * @abstract
 * @class PaymentProcessorDecorator
 * @implements {IPaymentProcessor}
 */
export abstract class PaymentProcessorDecorator implements IPaymentProcessor {
  /**
   * Creates decorator with wrapped processor
   * @param {IPaymentProcessor} processor - Processor to wrap
   */
  constructor(protected processor: IPaymentProcessor) {}

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    return this.processor.process(transaction);
  }

  protected modifyAmount(
    transaction: ITransaction,
    percent: number
  ): number {
    return transaction.amount * (1 + percent / 100);
  }
}

/**
 * Fee Decorator
 * Adds transaction fee to payment processing
 * @class FeeDecorator
 * @extends PaymentProcessorDecorator
 */
export class FeeDecorator extends PaymentProcessorDecorator {
  private feePercentage: number;

  constructor(processor: IPaymentProcessor, feePercentage: number = 2.9) {
    super(processor);
    this.feePercentage = feePercentage;
  }

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    const originalAmount = transaction.amount;
    const feeAmount = (originalAmount * this.feePercentage) / 100;
    transaction.amount += feeAmount;

    console.log(
      `[FEE] Applied ${this.feePercentage}% fee: $${feeAmount.toFixed(2)}`
    );

    const result = await super.process(transaction);

    if (result.success) {
      result.message += ` (includes $${feeAmount.toFixed(2)} fee)`;
    }

    return result;
  }
}

/**
 * Tax Decorator
 * Adds transaction tax to payment processing
 * @class TaxDecorator
 * @extends PaymentProcessorDecorator
 */
export class TaxDecorator extends PaymentProcessorDecorator {
  private taxRate: number;

  constructor(processor: IPaymentProcessor, taxRate: number = 8.5) {
    super(processor);
    this.taxRate = taxRate;
  }

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    const originalAmount = transaction.amount;
    const taxAmount = (originalAmount * this.taxRate) / 100;
    transaction.amount += taxAmount;

    console.log(`[TAX] Applied ${this.taxRate}% tax: $${taxAmount.toFixed(2)}`);

    const result = await super.process(transaction);

    if (result.success) {
      result.message += ` (includes $${taxAmount.toFixed(2)} tax)`;
    }

    return result;
  }
}

/**
 * Discount Decorator
 * Applies discount to payment processing
 * @class DiscountDecorator
 * @extends PaymentProcessorDecorator
 */
export class DiscountDecorator extends PaymentProcessorDecorator {
  private discountPercentage: number;

  constructor(processor: IPaymentProcessor, discountPercentage: number = 0) {
    super(processor);
    this.discountPercentage = discountPercentage;
  }

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    if (this.discountPercentage <= 0) {
      return super.process(transaction);
    }

    const originalAmount = transaction.amount;
    const discountAmount = (originalAmount * this.discountPercentage) / 100;
    transaction.amount -= discountAmount;

    console.log(
      `[DISCOUNT] Applied ${this.discountPercentage}% discount: -$${discountAmount.toFixed(
        2
      )}`
    );

    const result = await super.process(transaction);

    if (result.success) {
      result.message += ` (discount saved $${discountAmount.toFixed(2)})`;
    }

    return result;
  }
}

/**
 * Fraud Check Decorator
 * Flags high-value transactions for fraud review
 * @class FraudCheckDecorator
 * @extends PaymentProcessorDecorator
 */
export class FraudCheckDecorator extends PaymentProcessorDecorator {
  private riskThreshold = 5000;

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    if (transaction.amount > this.riskThreshold) {
      console.log(`[FRAUD_CHECK] ⚠️  High-value transaction flagged`);
      // Additional verification would happen here
    }

    return super.process(transaction);
  }
}

// Adapter Pattern - Normalize different provider APIs
// Allows different payment providers to work uniformly

/**
 * Legacy Payment Provider Interface
 * Contract for legacy payment systems
 * @interface ILegacyPaymentProvider
 */
export interface ILegacyPaymentProvider {
  executePayment(details: any): any;
}

/**
 * Legacy Stripe Adapter
 * Adapter pattern implementation for legacy Stripe API
 * Allows legacy systems to work with modern payment processing
 * @class LegacyStripeAdapter
 * @implements {IPaymentStrategy}
 */
export class LegacyStripeAdapter implements IPaymentStrategy {
  constructor(private legacyProvider: ILegacyPaymentProvider) {}

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    try {
      const legacyResult = this.legacyProvider.executePayment({
        amount: transaction.amount,
        currency: transaction.currency,
        paymentMethod: transaction.paymentMethod.getMaskedData(),
      });

      return {
        success: true,
        transactionId: transaction.id,
        message: `Adapted payment processed: ${legacyResult.status}`,
        timestamp: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Adaptation failed",
        timestamp: new Date(),
        error: error as Error,
      };
    }
  }
}

/**
 * Third Party Payment Adapter
 * Adapter pattern implementation for third-party payment services
 * Normalizes incompatible APIs to work with payment engine
 * @class ThirdPartyPaymentAdapter
 * @implements {IPaymentStrategy}
 */
export class ThirdPartyPaymentAdapter implements IPaymentStrategy {
  constructor(
    private thirdPartyService: {
      submitTransaction(data: any): Promise<any>;
    }
  ) {}

  async process(transaction: ITransaction): Promise<IProcessingResult> {
    const adaptedData = {
      txnId: transaction.id,
      totalAmount: transaction.amount,
      currencyCode: transaction.currency,
      paymentDetails: transaction.paymentMethod.getMaskedData(),
      timestamp: transaction.timestamp.toISOString(),
    };

    try {
      const result = await this.thirdPartyService.submitTransaction(
        adaptedData
      );
      return {
        success: result.approved,
        transactionId: transaction.id,
        message: result.message || "Payment submitted to third party",
        timestamp: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Third-party payment failed",
        timestamp: new Date(),
        error: error as Error,
      };
    }
  }
}

// Facade Pattern - Simplified interface for complex subsystem
// Provides high-level API hiding complexity of payment processing

/**
 * Payment Processing Facade
 * Facade pattern for simplified payment processing interface
 * Hides complexity of decorators, validators, and observers
 * @class PaymentProcessingFacade
 */
export class PaymentProcessingFacade {
  private eventManager: any;
  private transactionLogger: any;
  private emailNotifier: any;
  private fraudDetector: any;

  constructor(eventManager: any) {
    this.eventManager = eventManager;
  }

  attachObservers(
    logger: any,
    notifier: any,
    detector: any
  ): PaymentProcessingFacade {
    this.transactionLogger = logger;
    this.emailNotifier = notifier;
    this.fraudDetector = detector;

    this.eventManager.subscribe(logger);
    this.eventManager.subscribe(notifier);
    this.eventManager.subscribe(detector);

    return this;
  }

  async processPayment(
    transaction: ITransaction,
    processor: IPaymentProcessor
  ): Promise<IProcessingResult> {
    try {
      // Step 1: Validate
      if (!transaction.paymentMethod.validate()) {
        throw new Error("Payment method validation failed");
      }

      console.log(`\n[FACADE] Processing transaction ${transaction.id}...`);

      // Step 2: Process
      const result = await processor.process(transaction);

      // Step 3: Update status
      if (result.success) {
        (transaction as any).updateStatus(2); // COMPLETED
        this.eventManager.notifyStatusChange(transaction, 0); // From PENDING
      } else {
        (transaction as any).updateStatus(3); // FAILED
      }

      return result;
    } catch (error) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Payment processing failed",
        timestamp: new Date(),
        error: error as Error,
      };
    }
  }

  getTransactionLogs(): any {
    return this.transactionLogger.getLogs();
  }
}
