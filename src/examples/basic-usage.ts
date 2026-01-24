/**
 * Basic Usage Example - Payment Processing
 * Demonstrates all design patterns and SOLID principles in action
 */

import PaymentEngine from "../index";
import { Currency, Provider } from "../oop/models";

async function main() {
  console.log("╔═══════════════════════════════════════════════════════╗");
  console.log("║  Advanced Payment Processing System                   ║");
  console.log("║  Demonstrating: OOP, SOLID, and Design Patterns      ║");
  console.log("╚═══════════════════════════════════════════════════════╝\n");

  const engine = new PaymentEngine();

  // Example 1: Simple Credit Card Payment
  console.log("─── EXAMPLE 1: Simple Credit Card Payment ───\n");
  const creditCard = engine.createCreditCard(
    "4532015112830366",
    "12/25",
    "123",
    "John Doe"
  );

  const transaction1 = engine
    .buildTransaction()
    .setAmount(99.99)
    .setCurrency(Currency.USD)
    .setProvider(Provider.STRIPE)
    .setPaymentMethod(creditCard)
    .setDescription("Laptop Purchase")
    .build();

  const result1 = await engine.processPayment(transaction1, {
    addFee: true,
  });
  console.log("Result:", result1);

  // Example 2: Bank Transfer with Tax
  console.log("\n─── EXAMPLE 2: Bank Transfer with Tax ───\n");
  const bankTransfer = engine.createBankTransfer(
    "123456789",
    "987654321",
    "Jane Smith"
  );

  const transaction2 = engine
    .buildTransaction()
    .setAmount(500)
    .setCurrency(Currency.USD)
    .setProvider(Provider.PAYPAL)
    .setPaymentMethod(bankTransfer)
    .setDescription("Business Payment")
    .build();

  const result2 = await engine.processPayment(transaction2, {
    addFee: true,
    addTax: true,
  });
  console.log("Result:", result2);

  // Example 3: Digital Wallet with Discount
  console.log("\n─── EXAMPLE 3: Digital Wallet with Discount ───\n");
  const digitalWallet = engine.createDigitalWallet(
    "user@example.com",
    "Apple Pay"
  );

  const transaction3 = engine
    .buildTransaction()
    .setAmount(150)
    .setCurrency(Currency.EUR)
    .setProvider(Provider.SQUARE)
    .setPaymentMethod(digitalWallet)
    .setDescription("Online Course")
    .build();

  const result3 = await engine.processPayment(transaction3, {
    addFee: true,
    addTax: true,
    discount: 10, // 10% discount
  });
  console.log("Result:", result3);

  // Example 4: High-Value Transaction (Fraud Detection)
  console.log("\n─── EXAMPLE 4: High-Value Transaction (Fraud Detection) ───\n");
  const highValueCard = engine.createCreditCard(
    "4532015112830366",
    "12/26",
    "456",
    "Rich Client"
  );

  const transaction4 = engine
    .buildTransaction()
    .setAmount(15000)
    .setCurrency(Currency.GBP)
    .setProvider(Provider.STRIPE)
    .setPaymentMethod(highValueCard)
    .setDescription("Equipment Purchase")
    .build();

  const result4 = await engine.processPayment(transaction4, {
    addFee: true,
    addTax: true,
  });
  console.log("Result:", result4);

  // Display Statistics
  engine.printStatistics();

  // Display Transaction History
  console.log("\n=== TRANSACTION HISTORY ===");
  const history = engine.getTransactionHistory();
  history.forEach((txn) => {
    console.log(
      `ID: ${txn.id} | Amount: $${txn.amount.toFixed(2)} | Status: ${txn.status}`
    );
  });

  console.log("\n✅ Payment Processing Engine Demo Complete!\n");
}

main().catch(console.error);
