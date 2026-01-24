/**
 * Main Payment Engine - Entry Point
 * Orchestrates all components
 */

import {
  Provider,
  PaymentMethodType,
  Currency,
  TransactionStatus,
  ITransaction,
} from "./oop/models";
import { TransactionBuilder, PaymentMethodFactory } from "./oop/patterns/creational";
import {
  CreditCardStrategy,
  TransactionEventManager,
  TransactionLogger as BehavioralLogger,
  EmailNotifier,
  FraudDetector,
} from "./oop/patterns/behavioral";
import {
  FeeDecorator,
  TaxDecorator,
  DiscountDecorator,
  PaymentProcessingFacade,
} from "./oop/patterns/structural";
import { PaymentValidator, TransactionLogger as SolidLogger } from "./solid/solid";

export class PaymentEngine {
  private eventManager: TransactionEventManager;
  private logger: SolidLogger;
  private validator: PaymentValidator;
  private transactions: Map<string, ITransaction> = new Map();

  constructor() {
    this.eventManager = new TransactionEventManager();
    this.logger = new SolidLogger();
    this.validator = new PaymentValidator();

    // Setup observers
    this.setupObservers();
  }

  private setupObservers(): void {
    this.eventManager.subscribe(new BehavioralLogger());
    this.eventManager.subscribe(new EmailNotifier());
    this.eventManager.subscribe(new FraudDetector());
  }

  /**
   * Create a credit card payment method
   */
  createCreditCard(
    cardNumber: string,
    expiryDate: string,
    cvv: string,
    cardholderName: string
  ) {
    return PaymentMethodFactory.create(
      PaymentMethodType.CREDIT_CARD,
      cardNumber,
      expiryDate,
      cvv,
      cardholderName
    );
  }

  /**
   * Create a bank transfer payment method
   */
  createBankTransfer(
    accountNumber: string,
    routingNumber: string,
    accountHolderName: string
  ) {
    return PaymentMethodFactory.create(
      PaymentMethodType.BANK_TRANSFER,
      accountNumber,
      routingNumber,
      accountHolderName
    );
  }

  /**
   * Create a digital wallet payment method
   */
  createDigitalWallet(email: string, walletProvider: string) {
    return PaymentMethodFactory.create(
      PaymentMethodType.DIGITAL_WALLET,
      email,
      walletProvider
    );
  }

  /**
   * Build a transaction using builder pattern
   */
  buildTransaction() {
    return new TransactionBuilder();
  }

  /**
   * Process payment with decorators for fees, taxes, discounts
   */
  async processPayment(
    transaction: ITransaction,
    options: {
      addFee?: boolean;
      addTax?: boolean;
      discount?: number;
    } = {}
  ): Promise<any> {
    try {
      // Validate transaction
      if (!this.validator.validateAmount(transaction.amount)) {
        throw new Error("Invalid transaction amount");
      }

      // Initialize processor with strategy
      let processor: any = new (CreditCardStrategy as any)();

      // Apply decorators
      if (options.addFee) {
        processor = new FeeDecorator(processor, 2.9);
      }
      if (options.addTax) {
        processor = new TaxDecorator(processor, 8.5);
      }
      if (options.discount && options.discount > 0) {
        processor = new DiscountDecorator(processor, options.discount);
      }

      // Create facade for simplified interface
      const facade = new PaymentProcessingFacade(this.eventManager);
      const result = await facade.processPayment(transaction, processor);

      // Store transaction
      this.transactions.set(transaction.id, transaction);

      return result;
    } catch (error) {
      this.logger.log(`Payment processing error: ${error}`);
      return {
        success: false,
        transactionId: transaction.id,
        message: "Payment processing failed",
        timestamp: new Date(),
        error,
      };
    }
  }

  /**
   * Get transaction history
   */
  getTransactionHistory(): ITransaction[] {
    return Array.from(this.transactions.values());
  }

  /**
   * Get transaction by ID
   */
  getTransaction(id: string): ITransaction | undefined {
    return this.transactions.get(id);
  }

  /**
   * Get all logs
   */
  getLogs(): string[] {
    return this.logger.getLogs();
  }

  /**
   * Print statistics
   */
  printStatistics(): void {
    const transactions = Array.from(this.transactions.values());
    const completed = transactions.filter(
      (t) => t.status === TransactionStatus.COMPLETED
    );
    const failed = transactions.filter(
      (t) => t.status === TransactionStatus.FAILED
    );
    const totalAmount = completed.reduce((sum, t) => sum + t.amount, 0);

    console.log("\n=== PAYMENT ENGINE STATISTICS ===");
    console.log(`Total Transactions: ${transactions.length}`);
    console.log(`Completed: ${completed.length}`);
    console.log(`Failed: ${failed.length}`);
    console.log(`Total Amount Processed: $${totalAmount.toFixed(2)}`);
    console.log(`Observers: ${this.eventManager.getObserverCount()}`);
  }
}

export default PaymentEngine;
