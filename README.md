# 🏦 GlobalSQA Banking Automation Portfolio

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=Playwright&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)

## 📋 Project Overview

This repository hosts a robust automated test suite for the [GlobalSQA Banking Project](https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login). The project demonstrates a professional implementation of **Playwright** with **JavaScript**, utilizing the **Page Object Model (POM)** design pattern to ensure scalability, maintainability, and code reusability.

The primary goal is to validate critical business flows for both "Customer" and "Bank Manager" roles, ensuring the application functions correctly across different modern browsers.

## 🌐 Cross-Browser Testing

Quality assurance is not complete without verifying compatibility. This framework is configured to automatically run all tests across multiple browser engines to ensure consistent behavior:

| Browser Engine | Status | Description |
| :--- | :--- | :--- |
| **Chromium** | ✅ Supported | Tests Google Chrome, Microsoft Edge, and other Chromium-based browsers. |
| **Firefox** | ✅ Supported | Tests Mozilla Firefox to ensure compatibility with the Gecko engine. |

The configuration is managed via `playwright.config.js`, allowing for parallel execution and efficient resource usage.

## 🧪 Test Coverage

The suite consists of **13 unique test scenarios** that are executed against both supported browsers, resulting in total verification coverage.

### 🧑‍💼 Customer Role
Focuses on the end-user experience and account management.
*   **Authentication**: Secure login verification.
*   **Account Dashboard**: Validation of account numbers, balances, and currency types.
*   **Transactions**:
    *   **Deposits**: Verifying successful deposit processing and balance updates.
    *   **Withdrawals**: Testing withdrawal success and error handling (e.g., insufficient funds).
    *   **History**: Ensuring all transactions are accurately recorded in the log.
*   **Session Management**: Secure logout functionality.

### 👔 Bank Manager Role
Focuses on administrative tasks and system management.
*   **Access Control**: Secure login to the Manager Dashboard.
*   **Customer Management**:
    *   **Add Customer**: Creating new profiles using dynamic data generation (Faker).
    *   **Search**: locating customers by First Name, Last Name, and Post Code.
    *   **Delete**: Removing customer profiles from the system.
*   **Account Services**: Opening new accounts for existing customers with different currencies.

## 🛠️ Technology Stack

*   **Automation Framework**: [Playwright](https://playwright.dev/)
*   **Language**: JavaScript
*   **Design Pattern**: Page Object Model (POM)
*   **Data Generation**: `@faker-js/faker` for realistic, dynamic test data
*   **Reporting**: Native Playwright HTML Reporter
*   **Package Manager**: npm

## 📂 Project Structure

```plaintext
├── src
│   └── pages          # 🏗️ Page Objects (Locators & Methods)
│       ├── customer   # Customer actions (Deposit, Withdraw, etc.)
│       └── manager    # Manager actions (Add Customer, Open Account, etc.)
├── tests
│   ├── customer       # 🧪 Test Specs for Customer flows
│   └── manager        # 🧪 Test Specs for Manager flows
├── playwright.config.js # ⚙️ Global Test Configuration
└── package.json       # 📦 Dependencies & Scripts
```

## 🚀 Getting Started

### Prerequisites
*   **Node.js** (v14 or higher)
*   **npm** (Node Package Manager)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/darynahp/Playwright-Automation-Testing-Portfolio.git
    cd qa-playwright-automation-portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Install Playwright browsers**:
    ```bash
    npx playwright install
    ```

## 🏃‍♂️ Execution Commands

Run the tests using the following commands:

| Action | Command |
| :--- | :--- |
| **Run All Tests** (Headless) | `npm test` or `npx playwright test` |
| **Run in UI Mode** (Interactive) | `npx playwright test --ui` |
| **Run in Debug Mode** | `npx playwright test --debug` |
| **View Test Report** | `npx playwright show-report` |

---
