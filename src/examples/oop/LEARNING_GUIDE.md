# OOP Fundamentals Learning Guide

Welcome to your OOP interview preparation! This folder contains **individual lessons** for each core OOP concept.

## 📚 Files (in learning order)

### **Tier 1: Foundation** (Start here!)

1. **`00-classes-and-objects.ts`** ⭐ **START HERE**
   - What are classes and objects?
   - How to create instances
   - Properties vs Methods
   - Constructors
   - **Key Question**: "What's the difference between a class and an object?"

2. **`01-encapsulation.ts`** 🔒
   - Hide data with `private`
   - Expose with `public`
   - Getters and setters
   - Prevent invalid states
   - **Key Question**: "Why hide data with private?"

3. **`02-inheritance.ts`** 🧬
   - Extend classes with `extends`
   - Parent-child relationships
   - `super` keyword
   - Method overriding
   - **Key Question**: "How does inheritance help code reuse?"

4. **`03-polymorphism.ts`** 🎭
   - Same method, different behavior
   - Override methods in child classes
   - Dynamic dispatch
   - Real-world payment processors example
   - **Key Question**: "How does polymorphism enable flexibility?"

5. **`04-abstraction.ts`** 🎯
   - Hide complexity
   - Abstract classes
   - Interfaces
   - Define contracts
   - **Key Question**: "When to use abstract class vs interface?"

6. **`05-interfaces.ts`** 📋
   - Define contracts
   - Implement interfaces
   - Multiple interfaces
   - Optional properties
   - **Key Question**: "Can a class implement multiple interfaces?"

---

## 🎯 How to Use This Guide

### Option A: Sequential Learning
Read and run files in order (00 → 01 → 02 → 03 → 04 → 05)

### Option B: Self-Test
Try to answer interview questions BEFORE reading the answer in the file

### Option C: Code Along
Run each file, then modify the code to experiment

---

## 🏃 Quick Start

Run any lesson:
```bash
npx ts-node src/examples/oop/00-classes-and-objects.ts
npx ts-node src/examples/oop/01-encapsulation.ts
npx ts-node src/examples/oop/02-inheritance.ts
# ... etc
```

Each file runs standalone with console output - no complex setup needed!

---

## 📝 Interview Preparation Checklist

After each lesson, you should be able to answer:

### Classes & Objects
- [ ] Difference between class and object
- [ ] What is a constructor
- [ ] Properties vs methods
- [ ] How to create instances

### Encapsulation
- [ ] Why hide data?
- [ ] What are `private`, `public`, `protected`?
- [ ] How do getters/setters work?
- [ ] Real example: Bank account

### Inheritance
- [ ] What is `extends`?
- [ ] What does `super` do?
- [ ] What is method overriding?
- [ ] Parent-child relationships

### Polymorphism
- [ ] Definition: "One interface, many implementations"
- [ ] How does it work?
- [ ] What is dynamic dispatch?
- [ ] Real example: Payment gateways

### Abstraction
- [ ] Hide what, show what?
- [ ] Abstract class vs interface
- [ ] When to use each
- [ ] Real example: Database interface

### Interfaces
- [ ] What is a contract?
- [ ] Can implement multiple?
- [ ] Optional properties (`?`)
- [ ] Readonly properties

---

## 🎤 Interview Talking Points

For **each concept**, practice saying:

**1. The Problem**
```
"Without [concept], we would..."
Example: "Without encapsulation, anyone could set a negative balance"
```

**2. The Solution**
```
"So we use [concept] to..."
Example: "So we use private to hide the balance"
```

**3. The Real Example**
```
"In the payment system, we..."
Example: "In the payment system, we use polymorphism so any gateway works"
```

**4. The Trade-off**
```
"The cost is..."
Example: "The cost is slightly more complexity, but worth it for safety"
```

---

## 🔗 How They Connect

```
Classes & Objects (foundation)
         ↓
Encapsulation (hide data) + Inheritance (extend code)
         ↓
Polymorphism (same interface, different behavior)
         ↓
Abstraction (hide complexity) + Interfaces (define contracts)
         ↓
Design Patterns (Strategy, Observer, Decorator, etc.)
```

Each concept builds on the previous ones!

---

## 💡 Key Formulas

### Encapsulation Formula
```
PRIVATE data + PUBLIC methods = Controlled access
```

### Inheritance Formula
```
Parent class = General + Child class = Specific
```

### Polymorphism Formula
```
Same method name + Different implementation = Correct behavior at runtime
```

### Abstraction Formula
```
Hide details + Show interface = Easy to use
```

### Interface Formula
```
Interface = Contract + Class = Implementation
```

---

## 🎓 Study Schedule

**Day 1**: Classes & Objects + Encapsulation
- Run both, write notes
- Answer interview questions
- Create your own example

**Day 2**: Inheritance + Polymorphism
- Understand relationships
- Practice method overriding
- Think about real projects

**Day 3**: Abstraction + Interfaces
- See the pattern
- Connect to design patterns
- Ready for advanced topics

**Day 4**: Review + Practice
- Run all 6 files
- Answer ALL interview questions
- Prepare 2-minute explanation for each

**Day 5**: Interview Simulation
- Explain each concept (2 min each)
- Give real-world example
- Discuss trade-offs

---

## ❓ Quick Reference: Interview Questions

### Classes & Objects
**Q**: What's the difference between a class and an object?
**A**: Class is blueprint, object is instance

### Encapsulation
**Q**: Why hide data with private?
**A**: Prevent invalid states, control access

### Inheritance
**Q**: What does `extends` do?
**A**: Child class inherits parent's properties and methods

### Polymorphism
**Q**: How does polymorphism work?
**A**: Child overrides parent method, runtime picks correct version

### Abstraction
**Q**: What is abstraction?
**A**: Hide complexity, show only interface

### Interfaces
**Q**: Can a class implement multiple interfaces?
**A**: Yes! That's one of their key benefits

---

## 🚀 Next Steps After OOP Concepts

Once you master these 6 OOP fundamentals, you're ready for:
- Design Patterns (`../01-creational-patterns.ts`, etc.)
- SOLID Principles (`../../solid-principles/`)
- Advanced architecture patterns

---

## 📊 Concept Summary Table

| Concept | Main Idea | Key Feature | Use Case |
|---------|-----------|-------------|----------|
| Classes | Blueprints | Templates | Define structure |
| Encapsulation | Hide data | Private access | Prevent bugs |
| Inheritance | Code reuse | Parent-child | Share common code |
| Polymorphism | Flexible behavior | Override | Different algorithms |
| Abstraction | Hide complexity | Interface | Simplify API |
| Interfaces | Define contract | Implement | Guarantee structure |

---

Good luck! Master these 6 concepts and you'll nail OOP questions in interviews! 🎯
