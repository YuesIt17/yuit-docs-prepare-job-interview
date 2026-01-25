# Interview Preparation Examples

## Quick Learning Guide

This folder contains **simple, focused examples** for job interview preparation. Each file covers ONE concept so you can learn step-by-step.

### 📚 OOP & Design Patterns

Learn the 9 most important design patterns used in interviews:

#### **Creational Patterns** (How to create objects)
- `01-creational-patterns.ts` - Factory, Builder, Singleton
  - **Factory**: Hide object creation complexity
  - **Builder**: Build complex objects step-by-step
  - **Singleton**: Ensure only one instance exists

#### **Behavioral Patterns** (How objects communicate)
- `02-behavioral-patterns.ts` - Strategy, Observer, State
  - **Strategy**: Choose algorithm at runtime
  - **Observer**: Notify multiple listeners of changes
  - **State**: Change behavior based on state

#### **Structural Patterns** (How to compose objects)
- `03-structural-patterns.ts` - Decorator, Adapter, Facade
  - **Decorator**: Add responsibilities dynamically
  - **Adapter**: Bridge incompatible interfaces
  - **Facade**: Simplify complex systems

---

### 🎯 SOLID Principles

Master the 5 SOLID principles that every interviewer loves:

1. **`01-single-responsibility.ts`** - S
   - Each class has ONE reason to change
   - Easier to test, reuse, maintain

2. **`02-open-closed.ts`** - O
   - Open for extension, closed for modification
   - Add features without changing existing code

3. **`03-liskov-substitution.ts`** - L
   - Subtypes must be substitutable for base type
   - All implementations work the same way

4. **`04-interface-segregation.ts`** - I
   - Don't force clients to use interfaces they don't need
   - Split big interfaces into small ones

5. **`05-dependency-inversion.ts`** - D
   - Depend on abstractions, not concretions
   - Inject dependencies from outside

---

## How to Use These Examples

### Option 1: Run Individual Examples

Run any example with:
```bash
npx ts-node src/examples/oop/01-creational-patterns.ts
npx ts-node src/examples/solid-principles/01-single-responsibility.ts
```

### Option 2: Study & Learn

Each file has:
- ✅ **Code examples** (good vs bad)
- ✅ **Detailed explanations**
- ✅ **Interview questions** you should be able to answer
- ✅ **Real-world benefits**

### Option 3: Interview Practice

Read each file and practice:
1. Understand the problem
2. Explain the bad example
3. Explain the good example
4. Answer the interview questions
5. Think of your own examples

---

## Interview Talking Points

For each pattern/principle, be ready to explain:

**What it is** (1 sentence definition)
```
"Factory Pattern hides object creation complexity"
```

**Why use it** (the problem it solves)
```
"Instead of clients knowing how to create each type, the factory handles it"
```

**Real example** (from the code)
```
"PaymentMethodFactory creates CreditCard, BankTransfer, or DigitalWallet"
```

**Benefits** (what you gain)
```
"Easy to add new types, don't modify existing code"
```

---

## Learning Order

**Week 1: Creational**
- Monday: Factory Pattern
- Wednesday: Builder Pattern
- Friday: Singleton Pattern

**Week 2: Behavioral**
- Monday: Strategy Pattern
- Wednesday: Observer Pattern
- Friday: State Pattern

**Week 3: Structural**
- Monday: Decorator Pattern
- Wednesday: Adapter Pattern
- Friday: Facade Pattern

**Week 4: SOLID**
- Week 4: One principle per day (Monday-Friday)

---

## Quick Reference

### When to Use Each Pattern

| Pattern | When |
|---------|------|
| **Factory** | Multiple objects to create |
| **Builder** | Complex objects with many params |
| **Singleton** | Need one global instance |
| **Strategy** | 3+ different algorithms |
| **Observer** | Many listeners, loose coupling |
| **State** | Object behavior changes with state |
| **Decorator** | Add responsibilities dynamically |
| **Adapter** | Bridge incompatible interfaces |
| **Facade** | Simplify complex system |

### SOLID in One Line Each

| Principle | One Liner |
|-----------|-----------|
| **S**ingle Responsibility | One class = one reason to change |
| **O**pen/Closed | Extend, don't modify |
| **L**iskov Substitution | Subtypes work like base type |
| **I**nterface Segregation | Small interfaces, not fat ones |
| **D**ependency Inversion | Depend on abstractions |

---

## Tips for Interview Success

✅ **Know the difference**: Patterns solve different problems
- Factory vs Builder: Factory = "how to create", Builder = "how to construct"
- Strategy vs State: Strategy = "caller chooses", State = "object changes"
- Decorator vs Adapter: Decorator = "add responsibility", Adapter = "convert interface"

✅ **Always have examples**: Use payment system examples
- "In the PaymentProcessor, we use..."
- "The Factory creates different payment methods..."

✅ **Explain trade-offs**: Every pattern has costs
- "Factory adds abstraction but extra classes"
- "Decorator composes but harder to debug"

✅ **Connect to real code**: Show you understand implementation
- "We used Builder to avoid constructor overloading"
- "Observer decouples logging from processing"

---

## Project Structure

```
src/examples/
├── oop/
│   ├── 01-creational-patterns.ts    (Factory, Builder, Singleton)
│   ├── 02-behavioral-patterns.ts    (Strategy, Observer, State)
│   └── 03-structural-patterns.ts    (Decorator, Adapter, Facade)
├── solid-principles/
│   ├── 01-single-responsibility.ts
│   ├── 02-open-closed.ts
│   ├── 03-liskov-substitution.ts
│   ├── 04-interface-segregation.ts
│   └── 05-dependency-inversion.ts
├── basic-usage.ts                   (Complex real-world example)
└── patterns-demo.ts                 (Pattern showcases)
```

---

## Next Steps

1. **Read** each example file
2. **Understand** the code
3. **Run** each example: `npx ts-node src/examples/oop/01-creational-patterns.ts`
4. **Practice** answering the interview questions
5. **Memorize** the key concepts
6. **Prepare** examples from your own code

Good luck with your interview! 🚀
