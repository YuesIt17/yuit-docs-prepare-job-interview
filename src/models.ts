/**
 * Payment Processing Engine - Core Models
 * Defines fundamental types, interfaces, and concrete implementations for payment processing
 * 
 * @module models
 * @description Core domain models that represent payment entities and their contracts
 */

/**
 * Payment provider enumeration
 * Defines supported payment gateway providers
 * @enum {string}
 * @example
 * Provider.STRIPE // "STRIPE"
 * Provider.PAYPAL // "PAYPAL"
 */
export enum Provider {
  /** Stripe payment gateway */
  STRIPE = "STRIPE",
  /** PayPal payment gateway */
  PAYPAL = "PAYPAL",
  /** Square payment gateway */
  SQUARE = "SQUARE",
}

/**
 * Payment method type enumeration
 * Specifies the type of payment instrument being used
 * @enum {string}
 * @example
 * PaymentMethodType.CREDIT_CARD    // "CREDIT_CARD"
 * PaymentMethodType.BANK_TRANSFER  // "BANK_TRANSFER"
 */
export enum PaymentMethodType {
  /** Credit or debit card payment */
  CREDIT_CARD = "CREDIT_CARD",
  /** Direct bank account transfer */
  BANK_TRANSFER = "BANK_TRANSFER",
  /** Digital wallet (e.g., Apple Pay, Google Pay) */
  DIGITAL_WALLET = "DIGITAL_WALLET",
}

/**
 * Transaction status enumeration
 * Represents the lifecycle state of a transaction
 * @enum {string}
 * @example
 * TransactionStatus.PENDING     // Initial state
 * TransactionStatus.COMPLETED   // Successfully processed
 */
export enum TransactionStatus {
  /** Transaction created but not yet submitted */
  PENDING = "PENDING",
  /** Transaction submitted and being processed */
  PROCESSING = "PROCESSING",
  /** Transaction successfully completed */
  COMPLETED = "COMPLETED",
  /** Transaction failed to process */
  FAILED = "FAILED",
  /** Previously completed transaction has been refunded */
  REFUNDED = "REFUNDED",
}

/**
 * Currency enumeration
 * Supported currency codes for transactions
 * @enum {string}
 * @example
 * Currency.USD // "USD"
 * Currency.EUR // "EUR"
 */
export enum Currency {
  /** US Dollar */
  USD = "USD",
  /** Euro */
  EUR = "EUR",
  /** British Pound */
  GBP = "GBP",
  /** Japanese Yen */
  JPY = "JPY",
}

/**
 * Payment method interface
 * Contract for all payment method implementations
 * Ensures payment methods can be validated and securely masked
 * 
 * @interface IPaymentMethod
 * @example
 * const method: IPaymentMethod = new CreditCard(...);
 * if (method.validate()) {
 *   console.log(method.getMaskedData()); // "****-****-****-1234"
 * }
 */
export interface IPaymentMethod {
  /** Type of payment method */
  type: PaymentMethodType;
  
  /**
   * Validates the payment method
   * @returns {boolean} true if valid, false otherwise
   */
  validate(): boolean;
  
  /**
   * Returns masked payment data for display (PII protection)
   * @returns {string} Masked payment information
   */
  getMaskedData(): string;
}

/**
 * Transaction interface
 * Defines the contract for all transaction objects
 * Core entity representing a payment transaction
 * 
 * @interface ITransaction
 * @example
 * const txn: ITransaction = {
 *   id: "TXN_123456",
 *   amount: 99.99,
 *   currency: Currency.USD,
 *   provider: Provider.STRIPE,
 *   paymentMethod: creditCard,
 *   status: TransactionStatus.PENDING,
 *   timestamp: new Date(),
 *   description: "Product Purchase"
 * }
 */
export interface ITransaction {
  /** Unique transaction identifier */
  id: string;
  
  /** Transaction amount in decimal format */
  amount: number;
  
  /** Currency of transaction */
  currency: Currency;
  
  /** Payment provider to process this transaction */
  provider: Provider;
  
  /** Payment method used for this transaction */
  paymentMethod: IPaymentMethod;
  
  /** Current status of the transaction */
  status: TransactionStatus;
  
  /** Timestamp when transaction was created */
  timestamp: Date;
  
  /** Optional description of transaction purpose */
  description?: string;
}

export interface IProcessingResult {
  /** Whether payment processing succeeded */
  success: boolean;
  
  /** ID of the transaction that was processed */
  transactionId: string;
  
  /** Human-readable message about the result */
  message: string;
  
  /** Timestamp of the processing result */
  timestamp: Date;
  
  /** Error object if processing failed */
  error?: Error;
}

/**
 * Payment processor interface
 * Contract for payment processing implementations
 * All processors must implement this interface
 * 
 * @interface IPaymentProcessor
 */
export interface IPaymentProcessor {
  /**
   * Processes a payment transaction
   * @async
   * @param {ITransaction} transaction - Transaction to process
   * @returns {Promise<IProcessingResult>} Result of payment processing
   */
  process(transaction: ITransaction): Promise<IProcessingResult>;
}

/**
 * Transaction observer interface
 * Contract for observers that react to transaction state changes
 * Implements Observer pattern
 * 
 * @interface ITransactionObserver
 */
export interface ITransactionObserver {
  /**
   * Called when a transaction's status changes
   * @param {ITransaction} transaction - The updated transaction
   * @param {TransactionStatus} oldStatus - Previous transaction status
   */
  update(transaction: ITransaction, oldStatus: TransactionStatus): void;
}

/**
 * Payment provider interface
 * Contract for payment gateway provider implementations
 * 
 * @interface IPaymentProvider
 */
export interface IPaymentProvider {
  /** Name of the payment provider */
  name: string;
  
  /**
   * Process payment with provider-specific logic
   * @async
   * @param {any} data - Provider-specific payment data
   * @returns {Promise<IProcessingResult>} Processing result
   */
  process(data: any): Promise<IProcessingResult>;
}

/**
 * Credit Card implementation
 * Represents a credit or debit card payment method
 * Implements Luhn algorithm for card number validation
 * 
 * @class CreditCard
 * @implements {IPaymentMethod}
 * @example
 * const card = new CreditCard("4532015112830366", "12/25", "123", "John Doe");
 * if (card.validate()) {
 *   console.log(card.getMaskedData()); // "****-****-****-0366"
 * }
 */
export class CreditCard implements IPaymentMethod {
  type = PaymentMethodType.CREDIT_CARD;

  /**
   * Creates a new CreditCard instance
   * @param {string} cardNumber - Full credit card number (16-19 digits)
   * @param {string} expiryDate - Card expiry in MM/YY format
   * @param {string} cvv - Card verification value (3-4 digits)
   * @param {string} cardholderName - Name on the card
   */
  constructor(
    private cardNumber: string,
    private expiryDate: string,
    private cvv: string,
    private cardholderName: string
  ) {}

  validate(): boolean {
    // Luhn algorithm validation
    const digits = this.cardNumber.replace(/\D/g, "");
    if (digits.length < 13 || digits.length > 19) return false;

    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i], 10);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }

  /**
   * Returns credit card number masked except last 4 digits
   * Format: ****-****-****-1234
   * @returns {string} Masked card number for secure display
   */
  getMaskedData(): string {
    const last4 = this.cardNumber.slice(-4);
    return `****-****-****-${last4}`;
  }
}

/**
 * Bank Transfer implementation
 * Represents direct bank account transfer payment
 * 
 * @class BankTransfer
 * @implements {IPaymentMethod}
 * @example
 * const transfer = new BankTransfer("123456789", "987654321", "Jane Smith");
 * if (transfer.validate()) {
 *   console.log(transfer.getMaskedData()); // "Bank Account ending in 6789"
 * }
 */
export class BankTransfer implements IPaymentMethod {
  type = PaymentMethodType.BANK_TRANSFER;

  /**
   * Creates a new BankTransfer instance
   * @param {string} accountNumber - Bank account number (8-17 digits)
   * @param {string} routingNumber - Bank routing number (9 digits)
   * @param {string} accountHolderName - Account holder's name
   */
  constructor(
    private accountNumber: string,
    private routingNumber: string,
    private accountHolderName: string
  ) {}

  validate(): boolean {
    return (
      this.accountNumber.length >= 8 &&
      this.accountNumber.length <= 17 &&
      this.routingNumber.length === 9
    );
  }

  /**
   * Returns masked bank account info
   * @returns {string} Masked account information
   */
  getMaskedData(): string {
    const last4 = this.accountNumber.slice(-4);
    return `Bank Account ending in ${last4}`;
  }
}

/**
 * Digital Wallet implementation
 * Represents digital payment wallets like Apple Pay, Google Pay, etc.
 * 
 * @class DigitalWallet
 * @implements {IPaymentMethod}
 * @example
 * const wallet = new DigitalWallet("user@example.com", "Apple Pay");
 * if (wallet.validate()) {
 *   console.log(wallet.getMaskedData()); // "Apple Pay - us***@example.com"
 * }
 */
export class DigitalWallet implements IPaymentMethod {
  type = PaymentMethodType.DIGITAL_WALLET;

  /**
   * Creates a new DigitalWallet instance
   * @param {string} email - Associated email address
   * @param {string} walletProvider - Wallet provider name (Apple Pay, Google Pay, etc.)
   */
  constructor(private email: string, private walletProvider: string) {}

  validate(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  /**
   * Returns masked email
   * @returns {string} Masked wallet email
   */
  getMaskedData(): string {
    const maskedEmail = this.email.replace(/(.{2})(.*)(@.*)/, "$1***$3");
    return `${this.walletProvider} - ${maskedEmail}`;
  }
}

/**
 * Transaction implementation
 * Concrete transaction entity that implements ITransaction interface
 * Tracks payment transaction state and metadata
 * 
 * @class Transaction
 * @implements {ITransaction}
 * @example
 * const txn = new Transaction(
 *   "TXN_123456", 99.99, Currency.USD, Provider.STRIPE, creditCard
 * );
 * txn.updateStatus(TransactionStatus.PROCESSING);
 */
export class Transaction implements ITransaction {
  id: string;
  
  /** Current transaction status */
  status: TransactionStatus;
  
  /** When transaction was created/updated */
  timestamp: Date;

  /**
   * Creates a new Transaction instance
   * @param {string} id - Unique transaction identifier
   * @param {number} amount - Transaction amount in decimal format
   * @param {Currency} currency - Currency of transaction
   * @param {Provider} provider - Payment provider
   * @param {IPaymentMethod} paymentMethod - Payment method used
   * @param {string} [description] - Optional transaction description
   */
  constructor(
    id: string,
    public amount: number,
    public currency: Currency,
    public provider: Provider,
    public paymentMethod: IPaymentMethod,
    public description?: string
  ) {
    this.id = id;
    this.status = TransactionStatus.PENDING;
    this.timestamp = new Date();
  }

  /**
   * Updates transaction status and timestamp
   * @param {TransactionStatus} newStatus - New transaction status
   */
  updateStatus(newStatus: TransactionStatus): void {
    this.status = newStatus;
    this.timestamp = new Date();
  }
}
