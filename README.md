# Automation-Framework-Playwright-Typescript-Project-Swaglabs

Architected and implemented a professional-grade, end-to-end BDD Automation Framework utilizing **Playwright**, **TypeScript**, and **Cucumber**. Key features include full **Behavior Driven Development (BDD)** using Gherkin feature files, environment-based test execution, automatic failed-test rerun capability, structured logging (Winston), and rich HTML reporting (Multiple Cucumber HTML Reporter).

Specialized in driving high code quality and maximizing test coverage through architectural excellence.

## 📁 Framework Folder Structure

```
Automation-Framework-Playwright-Typescript-Project-Swaglabs/
├── .github/workflows/     # CI/CD pipeline configuration (GitHub Actions)
├── .vscode/               # Editor/workspace settings
├── src/test/              # Feature files, step definitions, page objects, helpers
├── cucumber.json          # Cucumber profiles (default & rerun)
├── package.json           # Dependencies & npm scripts
├── tsconfig.json          # TypeScript compiler configuration
└── .gitignore
```

## 🛠️ Tech Stack

* **Language:** TypeScript
* **Automation:** Playwright
* **Testing/BDD Framework:** Cucumber.js (Gherkin syntax)
* **Environment Management:** dotenv, cross-env
* **Reporting:** Multiple Cucumber HTML Reporter
* **Logging:** Winston
* **Runtime Tooling:** ts-node

## 📊 Test Execution Report

The framework auto-generates a detailed HTML report after every run using **multiple-cucumber-html-reporter**, along with structured logs via **Winston**.

## 🧠 Project Summary

While developing this Automation Framework for SwagLabs, I gained hands-on experience building a scalable, BDD-driven automation framework from scratch using Playwright and TypeScript.

## 💡 Key Learnings

* Designed a **BDD Framework** using Cucumber and Gherkin feature files with Playwright as the automation engine.
* Strengthened skills in **Playwright, TypeScript, and Cucumber.js**.
* Implemented **environment-based execution** (e.g., staging).
* Built a **pretest/posttest lifecycle**: automatically resetting the test-results folder before a run and generating the HTML report after it.
* Configured **automatic rerun of failed scenarios** using Cucumber's `@rerun.txt` mechanism.
* Integrated **Winston** for structured, leveled logging across the framework.
* Improved understanding of **Git/GitHub, BDD practices, and TypeScript tooling**.

## ⚙️ NPM Scripts

| Script | Description |
|---|---|
| `npm test` | Runs the full test suite against the `staging` environment via Cucumber.js |
| `npm run test:failed` | Reruns only the previously failed scenarios (using the `rerun` profile) |
| *(pretest)* | Auto-runs before `npm test` — resets/creates the `test-results` folder |
| *(posttest)* | Auto-runs after `npm test` — generates the HTML report |

## 🚀 Outcome

This project enhanced my ability to design maintainable, CI/CD-ready BDD frameworks and boosted my overall confidence as an Automation Test Engineer working with modern tools like Playwright and TypeScript.
