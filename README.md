# Advanced Payment Processing System 🏦

A comprehensive TypeScript implementation demonstrating **enterprise-grade architecture** using all major design patterns and SOLID principles.

## 📚 What You'll Learn

This project is a **complete reference implementation** for:

### Design Patterns
- **Creational**: Factory, Builder, Singleton
- **Behavioral**: Strategy, Observer, State
- **Structural**: Decorator, Adapter, Facade

### SOLID Principles
- **S**ingle Responsibility
- **O**pen/Closed
- **L**iskov Substitution
- **I**nterface Segregation
- **D**ependency Inversion

### OOP Concepts
- Encapsulation & Access Control
- Inheritance vs Composition
- Polymorphism
- Exception Handling

## 🏗️ Project Structure

```
src/
├── models.ts              # Core data models and interfaces
├── creational.ts          # Factory, Builder, Singleton patterns
├── behavioral.ts          # Strategy, Observer, State patterns
├── structural.ts          # Decorator, Adapter, Facade patterns
├── solid.ts              # SOLID principles implementation
├── index.ts              # Main PaymentEngine orchestrator
└── examples/
    ├── basic-usage.ts    # Simple usage examples
    └── patterns-demo.ts  # Pattern demonstrations
```

## 🚀 Quick Start

### Setup

```bash
# Install dependencies
npm install

# Build TypeScript to JavaScript
npm run build

# Run examples
npm start

# Watch mode (auto-compile)
npm run dev
```

### Basic Usage

```typescript
import PaymentEngine from "./src/index";
import { Currency, Provider } from "./src/models";

const engine = new PaymentEngine();

// Create payment method
const creditCard = engine.createCreditCard(
  "4532015112830366",
  "12/25",
  "123",
  "John Doe"
);

// Build transaction with fluent API
const transaction = engine
  .buildTransaction()
  .setAmount(99.99)
  .setCurrency(Currency.USD)
  .setProvider(Provider.STRIPE)
  .setPaymentMethod(creditCard)
  .setDescription("Purchase")
  .build();

// Process payment with decorators
const result = await engine.processPayment(transaction, {
  addFee: true,
  addTax: true,
  discount: 5,
});

console.log(result);
```

## 📋 Pattern Implementations

### Creational Patterns

#### Factory Pattern
```typescript
// Encapsulates object creation
const creditCard = PaymentMethodFactory.create(
  PaymentMethodType.CREDIT_CARD,
  cardNumber,
  expiryDate,
  cvv,
  name
);
```

**Benefits**:
- Decouples creation logic from usage
- Supports multiple payment method types
- Easy to add new types

#### Builder Pattern
```typescript
// Fluent API for complex objects
const transaction = new TransactionBuilder()
  .setAmount(100)
  .setCurrency(Currency.USD)
  .setProvider(Provider.STRIPE)
  .setPaymentMethod(creditCard)
  .build();
```

**Benefits**:
- Clear, readable transaction construction
- Mandatory fields enforced
- Validation during build

#### Singleton Pattern
```typescript
// Single global provider registry
const registry = PaymentProviderRegistry.getInstance();
```

**Benefits**:
- Centralized provider management
- Single source of truth
- Thread-safe initialization

### Behavioral Patterns

#### Strategy Pattern
```typescript
// Different algorithms for payment processing
const strategy = new CreditCardStrategy();
const result = await strategy.process(transaction);
```

**Benefits**:
- Runtime algorithm selection
- Easy to add new payment methods
- Encapsulates payment logic

#### Observer Pattern
```typescript
// Reactive notification system
eventManager.subscribe(new TransactionLogger());
eventManager.subscribe(new EmailNotifier());
eventManager.subscribe(new FraudDetector());
```

**Benefits**:
- Decoupled event handling
- Multiple independent observers
- Easy to add/remove observers

#### State Pattern
```typescript
// Transaction lifecycle management
const stateMachine = new TransactionStateMachine();
stateMachine.transition(TransactionStatus.PROCESSING);
```

**Benefits**:
- Clear state transitions
- Prevents invalid state changes
- Encapsulates state behavior

### Structural Patterns

#### Decorator Pattern
```typescript
// Dynamically add fees, taxes, discounts
let processor = baseStrategy;
processor = new FeeDecorator(processor, 2.9);
processor = new TaxDecorator(processor, 8.5);
processor = new DiscountDecorator(processor, 10);
```

**Benefits**:
- Add responsibilities without modification
- Flexible composition
- Separates concerns

#### Adapter Pattern
```typescript
// Normalize different provider APIs
const adapter = new LegacyStripeAdapter(legacyProvider);
```

**Benefits**:
- Integrates incompatible interfaces
- Isolates legacy code
- Future-proof design

#### Facade Pattern
```typescript
// Simplified high-level interface
const facade = new PaymentProcessingFacade(eventManager);
await facade.processPayment(transaction, processor);
```

**Benefits**:
- Hides complexity
- Provides unified interface
- Reduces client coupling

## 🎯 SOLID Principles

### Single Responsibility
Each class has one reason to change:
- `PaymentValidator` - validates
- `TransactionLogger` - logs
- `PaymentProviderManager` - manages providers

### Open/Closed
Open for extension, closed for modification:
```typescript
// Extend via new strategies/decorators, not modification
class NewPaymentMethodStrategy implements IPaymentStrategy { }
```

### Liskov Substitution
Subtypes substitutable for base types:
```typescript
// Any gateway works with PaymentProcessor
const processor = new PaymentProcessor(new StripeGateway());
const processor = new PaymentProcessor(new PayPalGateway());
```

### Interface Segregation
Focused, client-specific interfaces:
```typescript
interface ICanValidate { validate(): boolean; }
interface ICanProcess { process(): Promise<any>; }
interface ICanLog { log(message: string): void; }
```

### Dependency Inversion
Depend on abstractions, not concretions:
```typescript
// Depends on IPaymentGateway abstraction
class PaymentService {
  constructor(gateway: IPaymentGateway) { }
}
```

## 📊 Examples

### Example 1: Simple Payment
```typescript
const result = await engine.processPayment(transaction, {
  addFee: true,
});
```

### Example 2: Complex Payment with All Decorators
```typescript
const result = await engine.processPayment(transaction, {
  addFee: true,
  addTax: true,
  discount: 10,
});
```

### Example 3: Multiple Observers
Automatically logs, emails, and detects fraud:
```typescript
// Observers notified automatically via Observer pattern
```

## 🧪 Architecture Highlights

### Separation of Concerns
- **Models**: Data structures
- **Creational**: Object creation
- **Behavioral**: Business logic
- **Structural**: Relationships
- **SOLID**: Principles implementation

### Extensibility
Add new features without modifying existing code:
```typescript
// Add new payment method
class CryptoWallet implements IPaymentMethod { }

// Add new decorator
class InsuranceDecorator extends PaymentProcessorDecorator { }

// Add new observer
class ComplianceChecker implements ITransactionObserver { }
```

### Testability
Clear interfaces and dependency injection:
```typescript
const mockGateway = new MockPaymentGateway();
const service = new PaymentService(mockGateway);
```

## 🎓 Learning Objectives

After studying this codebase, you'll understand:

✅ When and why to use each design pattern  
✅ How to apply SOLID principles effectively  
✅ Enterprise-grade code organization  
✅ Dependency injection and inversion of control  
✅ Observer patterns for reactive systems  
✅ Decorator patterns for cross-cutting concerns  
✅ Factory patterns for object creation  
✅ Builder patterns for complex objects  
✅ Strategy patterns for algorithmic variation  
✅ How to write extensible, maintainable code  

## 💡 Interview Talking Points

1. **Pattern Usage**: "I used the Factory pattern for payment method creation to encapsulate the logic and make it easy to add new types."

2. **SOLID Principles**: "Each validator, logger, and manager has a single responsibility, making the code more maintainable."

3. **Extensibility**: "New payment methods can be added without modifying existing code—the system is open for extension but closed for modification."

4. **Composition**: "The Decorator pattern allows flexible composition of fees, taxes, and discounts without creating a complex class hierarchy."

5. **Event Handling**: "The Observer pattern decouples transaction processors from loggers, notifiers, and fraud detectors."

## 📝 Compilation & Execution

```bash
# Compile TypeScript
npm run build

# Output in dist/
# dist/
# ├── models.js
# ├── creational.js
# ├── behavioral.js
# ├── structural.js
# ├── solid.js
# ├── index.js
# └── examples/

# Run compiled JavaScript
node dist/examples/basic-usage.js
```

## 🔧 Technologies

- **TypeScript** - Type-safe development
- **Node.js** - Runtime
- **ES2020+** - Modern JavaScript

## 📄 License

MIT

---

**Ready to be the OOP & Design Patterns Hero?** 🦸

This project provides everything you need to ace system design interviews and build production-grade applications!
