# AI Coding Instructions for Advanced Payment Processing System

## Project Overview

A comprehensive TypeScript implementation demonstrating **enterprise-grade architecture** using all major design patterns (Creational, Behavioral, Structural) and SOLID principles. This project serves as both an interview preparation resource and a production-grade reference implementation.

**Core Purpose**: Interview preparation focusing on OOP mastery, design patterns, and SOLID principles through a realistic payment processing system.

## Architecture Overview

### Layer Structure (Separation of Concerns)
```
src/
├── models.ts              # Core entities: CreditCard, BankTransfer, DigitalWallet, Transaction
├── creational.ts          # Factory, Builder, Singleton patterns
├── behavioral.ts          # Strategy, Observer, State patterns
├── structural.ts          # Decorator, Adapter, Facade patterns
├── solid.ts              # SOLID principles implementations
└── index.ts              # PaymentEngine orchestrator (main entry point)
```

### Design Patterns Used

**Creational (Object Creation)**
- **Factory**: `PaymentMethodFactory`, `PaymentProviderFactory` - Encapsulate creation logic, easy type addition
- **Builder**: `TransactionBuilder` - Fluent API for complex `Transaction` objects with validation
- **Singleton**: `PaymentProviderRegistry` - Single global provider instance

**Behavioral (Communication & Logic)**
- **Strategy**: `CreditCardStrategy`, `BankTransferStrategy`, `DigitalWalletStrategy` - Runtime payment algorithm selection
- **Observer**: `TransactionEventManager` with `TransactionLogger`, `EmailNotifier`, `FraudDetector` - Decoupled event notifications
- **State**: `TransactionStateMachine` - Transaction lifecycle (PENDING → PROCESSING → COMPLETED/FAILED)

**Structural (Composition & Relationships)**
- **Decorator**: `FeeDecorator`, `TaxDecorator`, `DiscountDecorator`, `FraudCheckDecorator` - Dynamically add responsibilities
- **Adapter**: `LegacyStripeAdapter`, `ThirdPartyPaymentAdapter` - Normalize incompatible APIs
- **Facade**: `PaymentProcessingFacade` - Simplified high-level interface hiding complexity

### SOLID Principles Implementation

| Principle | Implementation |
|-----------|----------------|
| **S**ingle Responsibility | `PaymentValidator` (validates), `TransactionLogger` (logs), `PaymentProviderManager` (manages) |
| **O**pen/Closed | Extend via new `Strategy`/`Decorator` implementations, not modification of core |
| **L**iskov Substitution | `StripeGateway`, `PayPalGateway`, `SquareGateway` all work with `PaymentProcessor` |
| **I**nterface Segregation | `ICanValidate`, `ICanProcess`, `ICanLog`, `ICanNotify` - focused contracts |
| **D**ependency Inversion | `PaymentService(gateway: IPaymentGateway)` depends on abstraction, not concrete |

## Key Workflows

### Building & Compilation
```bash
npm run build          # Compile TypeScript → JavaScript in dist/
npm run dev            # Watch mode (continuous compilation)
npm run clean          # Remove dist/ directory
```

### Running Examples
```bash
npm start              # Run dist/examples/basic-usage.js
npm run test           # Run dist/tests/test-runner.js
```

### Project Structure After Build
```
dist/
├── models.js          # Compiled models
├── creational.js      # Compiled factory/builder/singleton
├── behavioral.js      # Compiled strategies/observers
├── structural.js      # Compiled decorators/adapters/facade
├── solid.js          # Compiled SOLID examples
├── index.js          # Compiled PaymentEngine
└── examples/
    ├── basic-usage.js          # Executable examples
    └── patterns-demo.js        # Pattern demonstrations
```

## Code Patterns & Conventions

### Payment Method Creation (Factory Pattern)
```typescript
// Use PaymentMethodFactory for consistency
const card = PaymentMethodFactory.create(
  PaymentMethodType.CREDIT_CARD,
  cardNumber, expiryDate, cvv, name
);
```

### Transaction Building (Builder Pattern)
```typescript
// Always use TransactionBuilder for complex objects
const txn = new TransactionBuilder()
  .setAmount(99.99)
  .setCurrency(Currency.USD)
  .setProvider(Provider.STRIPE)
  .setPaymentMethod(card)
  .build();
```

### Processor Composition (Decorator Pattern)
```typescript
// Stack decorators for fees, taxes, discounts
let processor = baseStrategy;
processor = new FeeDecorator(processor, 2.9);
processor = new TaxDecorator(processor, 8.5);
processor = new DiscountDecorator(processor, 10);
// Final amount includes all decorations
```

### Event Subscription (Observer Pattern)
```typescript
// Observers automatically notified of transaction changes
eventManager.subscribe(new TransactionLogger());
eventManager.subscribe(new EmailNotifier());
```

## Critical Files & Patterns

| File | Pattern | Key Responsibility |
|------|---------|-------------------|
| `models.ts` | Core Entities | Define `IPaymentMethod`, `ITransaction` interfaces; concrete implementations |
| `creational.ts` | Factory/Builder/Singleton | Object creation; `PaymentMethodFactory`, `TransactionBuilder`, `PaymentProviderRegistry` |
| `behavioral.ts` | Strategy/Observer/State | Business logic; payment strategies, event management, state transitions |
| `structural.ts` | Decorator/Adapter/Facade | Composition; layered processors, API normalization, unified interface |
| `solid.ts` | SOLID Examples | Principle demonstrations; validator, logger, service factory |
| `index.ts` | Orchestrator | Main `PaymentEngine` class; coordinates all subsystems |

## External Dependencies

```json
{
  "dependencies": {},
  "devDependencies": {
    "typescript": "^5.3.3",    // TypeScript compiler
    "rimraf": "^5.0.5"          // Clean utility (npm run clean)
  }
}
```

**No Runtime Dependencies** - Pure TypeScript/JavaScript implementation for interview clarity.

## Testing Strategy

Located in `src/tests/test-runner.ts`:
- Factory pattern tests (object creation)
- Builder pattern tests (validation, construction)
- Payment validation tests (Luhn algorithm, format checks)
- Observer pattern tests (subscription/notification)
- SOLID principle tests (responsibility, substitution)

Run tests: `npm run build && npm run test`

## Common Development Tasks

### Add New Payment Method
1. Implement `IPaymentMethod` in `models.ts`
2. Update `PaymentMethodFactory.create()` in `creational.ts`
3. Add new strategy in `behavioral.ts` if needed

### Add New Decorator (e.g., Insurance Fee)
```typescript
export class InsuranceDecorator extends PaymentProcessorDecorator {
  async process(txn): Promise<IProcessingResult> {
    txn.amount += txn.amount * 0.015; // 1.5% insurance
    return super.process(txn);
  }
}
```

### Add New Observer (e.g., Compliance Logger)
```typescript
export class ComplianceLogger implements ITransactionObserver {
  update(txn: ITransaction, oldStatus: TransactionStatus): void {
    // Log for compliance
  }
}
// eventManager.subscribe(new ComplianceLogger());
```

## Interview Talking Points

✅ **Pattern Selection**: Explain why Factory for creation, Strategy for algorithms, Decorator for concerns  
✅ **SOLID Benefits**: Discuss maintainability, extensibility, testability improvements  
✅ **Extensibility**: Show adding new payment types/decorators without modifying existing code  
✅ **Event-Driven**: Explain Observer pattern enabling loosely-coupled logging/fraud/email  
✅ **Type Safety**: TypeScript interfaces ensure contract compliance at compile-time  
✅ **Composition Over Inheritance**: Demonstrate Decorator and Adapter patterns avoiding brittle hierarchies  

## Performance Considerations

- **Singleton Registry**: Single provider instance avoids repeated initialization
- **Lazy Evaluation**: Providers created only when needed
- **Decorator Composition**: Efficient stacking of responsibilities
- **Async Processing**: Strategies support Promise-based operations

## Notes for AI Agents

1. **File Relationships**: All patterns work together through `PaymentEngine` in `index.ts`
2. **Type Safety**: Rely on TypeScript interfaces (`I*` prefix) for contracts
3. **Extensibility First**: Assume requirements will change; avoid breaking existing code
4. **Observer Decoupling**: `TransactionEventManager` isolates business logic from side effects
5. **Testing**: Each pattern has dedicated tests in `test-runner.ts`
