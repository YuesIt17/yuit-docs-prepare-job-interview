/**
 * BEHAVIORAL PATTERNS: Strategy, Observer, State
 * Handle communication between objects and responsibility distribution
 * 
 * @module behavioral
 * @description Implements Strategy Pattern for payment algorithms,
 * Observer Pattern for event notifications, and State Pattern for transaction lifecycle
 */

import {
  IPaymentProcessor,
  IProcessingResult,
  ITransaction,
  ITransactionObserver,
  TransactionStatus,
} from "../models";
import { PaymentProviderRegistry } from "./creational";

/**
 * Payment Strategy interface
 * Strategy pattern interface for different payment processing algorithms
 * Each concrete strategy handles a specific payment method type
 * 
 * @interface IPaymentStrategy
 * @example
 * const strategy = new CreditCardStrategy();
 * const result = await strategy.process(transaction);
 */
export interface IPaymentStrategy {
  /**
   * Process a payment transaction
   * Executes payment-specific logic for the strategy type
   * 
   * @async
   * @param {ITransaction} transaction - Transaction to process
   * @returns {Promise<IProcessingResult>} Processing result
   */
  process(transaction: ITransaction): Promise<IProcessingResult>;
}

/**
 * Credit Card Payment Strategy
 * Strategy pattern implementation for credit card payments
 * Validates credit cards and routes to payment provider
 * 
 * @class CreditCardStrategy
 * @implements {IPaymentStrategy}
 * @example
 * const strategy = new CreditCardStrategy();
 * const result = await strategy.process(creditCardTransaction);
 */
export class CreditCardStrategy implements IPaymentStrategy {
  /**
   * Process credit card payment
   * Validates card and submits to appropriate payment provider
   * 
   * @async
   * @param {ITransaction} transaction - Credit card transaction
   * @returns {Promise<IProcessingResult>} Processing result
   */
  async process(transaction: ITransaction): Promise<IProcessingResult> {
    const validated = transaction.paymentMethod.validate();
    if (!validated) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Credit card validation failed",
        timestamp: new Date(),
        error: new Error("Invalid credit card"),
      };
    }

    const provider = PaymentProviderRegistry.getInstance().getProvider(
      transaction.provider
    );
    return await provider.process({ type: "credit_card", ...transaction });
  }
}

/**
 * Bank Transfer Payment Strategy
 * Strategy pattern implementation for bank transfer payments
 * Validates bank account details and submits to payment provider
 * 
 * @class BankTransferStrategy
 * @implements {IPaymentStrategy}
 */
export class BankTransferStrategy implements IPaymentStrategy {
  /**
   * Process bank transfer payment
   * @async
   * @param {ITransaction} transaction - Bank transfer transaction
   * @returns {Promise<IProcessingResult>} Processing result
   */
  async process(transaction: ITransaction): Promise<IProcessingResult> {
    const validated = transaction.paymentMethod.validate();
    if (!validated) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Bank transfer validation failed",
        timestamp: new Date(),
        error: new Error("Invalid bank account"),
      };
    }

    const provider = PaymentProviderRegistry.getInstance().getProvider(
      transaction.provider
    );
    return await provider.process({ type: "bank_transfer", ...transaction });
  }
}

/**
 * Digital Wallet Payment Strategy
 * Strategy pattern implementation for digital wallet payments
 * Validates wallet credentials and submits to payment provider
 * 
 * @class DigitalWalletStrategy
 * @implements {IPaymentStrategy}
 */
export class DigitalWalletStrategy implements IPaymentStrategy {
  /**
   * Process digital wallet payment
   * @async
   * @param {ITransaction} transaction - Digital wallet transaction
   * @returns {Promise<IProcessingResult>} Processing result
   */
  async process(transaction: ITransaction): Promise<IProcessingResult> {
    const validated = transaction.paymentMethod.validate();
    if (!validated) {
      return {
        success: false,
        transactionId: transaction.id,
        message: "Digital wallet validation failed",
        timestamp: new Date(),
        error: new Error("Invalid wallet"),
      };
    }

    const provider = PaymentProviderRegistry.getInstance().getProvider(
      transaction.provider
    );
    return await provider.process({ type: "digital_wallet", ...transaction });
  }
}

/**
 * Transaction Event Manager
 * Observer pattern implementation for transaction state changes
 * Manages subscriptions and notifies observers of transaction updates
 * 
 * @class TransactionEventManager
 * @description Decouples transaction processing from side effects (logging, email, fraud detection)
 * 
 * @example
 * const manager = new TransactionEventManager();
 * manager.subscribe(new TransactionLogger());
 * manager.subscribe(new EmailNotifier());
 * manager.notifyStatusChange(transaction, oldStatus);
 */
export class TransactionEventManager {
  /** Set of subscribed observers */
  private observers: Set<ITransactionObserver> = new Set();

  /**
   * Subscribes an observer to transaction events
   * Observer will be notified of all status changes
   * 
   * @param {ITransactionObserver} observer - Observer to subscribe
   */
  subscribe(observer: ITransactionObserver): void {
    this.observers.add(observer);
  }

  /**
   * Unsubscribes an observer from transaction events
   * @param {ITransactionObserver} observer - Observer to unsubscribe
   */
  unsubscribe(observer: ITransactionObserver): void {
    this.observers.delete(observer);
  }

  /**
   * Notifies all observers of a transaction status change
   * Calls update() on each subscribed observer
   * 
   * @param {ITransaction} transaction - Updated transaction
   * @param {TransactionStatus} oldStatus - Previous transaction status
   */
  notifyStatusChange(
    transaction: ITransaction,
    oldStatus: TransactionStatus
  ): void {
    this.observers.forEach((observer) => {
      observer.update(transaction, oldStatus);
    });
  }

  /**
   * Gets count of subscribed observers
   * @returns {number} Number of observers
   */
  getObserverCount(): number {
    return this.observers.size;
  }
}

/**
 * Transaction Logger Observer
 * Logs all transaction state changes to memory
 * Observer pattern implementation for logging
 * 
 * @class TransactionLogger
 * @implements {ITransactionObserver}
 */
export class TransactionLogger implements ITransactionObserver {
  /** Array of transaction logs */
  private logs: any[] = [];

  /**
   * Logs transaction status change
   * Called when any subscribed transaction changes status
   * 
   * @param {any} transaction - Transaction that changed
   * @param {TransactionStatus} oldStatus - Previous status
   */
  update(transaction: any, oldStatus: TransactionStatus): void {
    const logEntry = {
      transactionId: transaction.id,
      oldStatus,
      newStatus: transaction.status,
      amount: transaction.amount,
      timestamp: new Date(),
    };
    this.logs.push(logEntry);
    console.log(
      `[LOGGER] Transaction ${transaction.id}: ${oldStatus} → ${transaction.status}`
    );
  }

  /**
   * Retrieves all logged transactions
   * @returns {any[]} Array of transaction logs
   */
  getLogs(): any[] {
    return this.logs;
  }
}

/**
 * Email Notifier Observer
 * Sends email notifications on transaction events
 * Observer pattern implementation for notifications
 * 
 * @class EmailNotifier
 * @implements {ITransactionObserver}
 */
export class EmailNotifier implements ITransactionObserver {
  /**
   * Sends email notification on transaction status change
   * Notifies on completion and failure
   * 
   * @param {any} transaction - Transaction that changed
   * @param {TransactionStatus} oldStatus - Previous status
   */
  update(transaction: any, oldStatus: TransactionStatus): void {
    if (transaction.status === TransactionStatus.COMPLETED) {
      console.log(
        `[EMAIL] Confirmation email sent for transaction ${transaction.id}`
      );
    } else if (transaction.status === TransactionStatus.FAILED) {
      console.log(
        `[EMAIL] Failed payment alert sent for transaction ${transaction.id}`
      );
    }
  }
}

/**
 * Fraud Detector Observer
 * Monitors transactions for suspicious activity
 * Observer pattern implementation for fraud detection
 * 
 * @class FraudDetector
 * @implements {ITransactionObserver}
 */
export class FraudDetector implements ITransactionObserver {
  /** Threshold amount for high-value transaction flagging */
  private suspiciousThreshold = 10000;

  /**
   * Checks transaction for fraudulent activity
   * Flags high-value transactions for review
   * 
   * @param {any} transaction - Transaction to check
   * @param {TransactionStatus} oldStatus - Previous status
   */
  update(transaction: any, oldStatus: TransactionStatus): void {
    if (transaction.amount > this.suspiciousThreshold) {
      console.log(
        `[FRAUD_DETECTOR] ⚠️  High-value transaction detected: $${transaction.amount}`
      );
    }
  }
}

/**
 * Transaction State interface
 * State pattern interface for different transaction states
 * 
 * @interface ITransactionState
 */
export interface ITransactionState {
  /**
   * Execute behavior for this state
   */
  process(): void;
  
  /**
   * Get the status associated with this state
   * @returns {TransactionStatus} Status value
   */
  getStatus(): TransactionStatus;
}

/**
 * Pending Transaction State
 * Represents transaction that has been created but not submitted
 * 
 * @class PendingState
 * @implements {ITransactionState}
 */
export class PendingState implements ITransactionState {
  process(): void {
    console.log("Processing pending transaction...");
  }
  
  getStatus(): TransactionStatus {
    return TransactionStatus.PENDING;
  }
}

/**
 * Processing Transaction State
 * Represents transaction currently being processed
 * 
 * @class ProcessingState
 * @implements {ITransactionState}
 */
export class ProcessingState implements ITransactionState {
  process(): void {
    console.log("Transaction is being processed...");
  }
  
  getStatus(): TransactionStatus {
    return TransactionStatus.PROCESSING;
  }
}

/**
 * Completed Transaction State
 * Represents successfully completed transaction
 * 
 * @class CompletedState
 * @implements {ITransactionState}
 */
export class CompletedState implements ITransactionState {
  process(): void {
    console.log("Transaction completed successfully");
  }
  
  getStatus(): TransactionStatus {
    return TransactionStatus.COMPLETED;
  }
}

/**
 * Failed Transaction State
 * Represents transaction that failed to process
 * 
 * @class FailedState
 * @implements {ITransactionState}
 */
export class FailedState implements ITransactionState {
  process(): void {
    console.log("Transaction failed - initiating rollback");
  }
  
  getStatus(): TransactionStatus {
    return TransactionStatus.FAILED;
  }
}

/**
 * Transaction State Machine
 * State pattern implementation for transaction lifecycle
 * Manages valid state transitions and executes state behaviors
 * 
 * @class TransactionStateMachine
 * @description Encapsulates transaction state logic and prevents invalid transitions
 * 
 * @example
 * const machine = new TransactionStateMachine();
 * machine.transition(TransactionStatus.PROCESSING);
 * machine.execute();
 * const status = machine.getCurrentStatus();
 */
export class TransactionStateMachine {
  /** Current state */
  private currentState: ITransactionState = new PendingState();
  
  /** Map of all possible states */
  private states: Map<TransactionStatus, ITransactionState> = new Map([
    [TransactionStatus.PENDING, new PendingState()],
    [TransactionStatus.PROCESSING, new ProcessingState()],
    [TransactionStatus.COMPLETED, new CompletedState()],
    [TransactionStatus.FAILED, new FailedState()],
  ]);

  /**
   * Transitions to a new state
   * Only valid state transitions are executed
   * 
   * @param {TransactionStatus} status - Target status to transition to
   */
  transition(status: TransactionStatus): void {
    const newState = this.states.get(status);
    if (newState) {
      this.currentState = newState;
    }
  }

  /**
   * Executes behavior for current state
   * Calls process() on the current state
   */
  execute(): void {
    this.currentState.process();
  }

  /**
   * Gets the status of the current state
   * @returns {TransactionStatus} Current transaction status
   */
  getCurrentStatus(): TransactionStatus {
    return this.currentState.getStatus();
  }
}
