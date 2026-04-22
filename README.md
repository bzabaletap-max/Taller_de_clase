# Vulnerable Node.js App for Snyk Demo

This project is a small Node.js application created for class and demonstration purposes. The main goal is not the web page itself, but to show how **Snyk** can detect vulnerabilities in third-party dependencies.

## What This Project Does

The application starts a simple Express server and exposes one route:

- `/`: returns an HTML page

When you open the app in the browser, it shows:

- a greeting message
- the current time
- a warning that the project contains vulnerable dependencies

The app is intentionally simple so the focus stays on **Software Composition Analysis (SCA)** with Snyk.

## Why This Project Is Useful for Class

This repository demonstrates an important security idea:

Even if your own code is small and simple, your project can still be at risk because of the packages you install.

This app intentionally uses old dependency versions with known issues so Snyk can find them during a scan.

## Vulnerable Dependencies Included on Purpose

This project includes these outdated packages:

- `express@4.16.0`
- `lodash@4.17.10`
- `moment@2.24.0`

These versions are included only for educational purposes.

## Requirements

Before running the project, make sure you have:

- `Node.js`
- `npm`

To verify:

```bash
node -v
npm -v
```

## How to Run the Project

1. Open a terminal inside the project folder.

2. Install dependencies:

```bash
npm install
```

3. Start the app:

```bash
npm start
```

4. Open the browser and go to:

```text
http://localhost:3000
```

## What You Should See

The browser should display:

- a basic HTML page
- the current date and time
- a message explaining that the app contains vulnerable dependencies

## How to Scan the Project with Snyk

### 1. Install Snyk CLI

```bash
npm install -g snyk
```

### 2. Authenticate in Snyk

This step may open the browser:

```bash
snyk auth
```

### 3. Run the vulnerability scan

From the root of this project, execute:

```bash
snyk test
```

### 4. Optional: upload the project to Snyk monitoring

```bash
snyk monitor
```

## What Snyk Does Here

Snyk checks the dependencies declared in `package.json` and resolved in `package-lock.json`.

It reports:

- vulnerable packages
- severity level
- affected versions
- upgrade recommendations

This means Snyk helps identify security risk in the software supply chain, not only in the code written by the developer.

## How to Explain This Project in Class

You can describe it like this:

> This is a simple Node.js application built to demonstrate how Snyk detects vulnerabilities in open-source dependencies. The application itself only shows a basic web page, but its real educational value is that it includes intentionally outdated packages. By running `snyk test`, we can see how dependency scanning works in a real project and how developers can prevent vulnerable libraries from reaching production.

## Suggested Classroom Flow

1. Run `npm install`
2. Run `npm start`
3. Open `http://localhost:3000`
4. Explain that the app works normally even though it uses vulnerable packages
5. Run `snyk test`
6. Review the vulnerabilities reported by Snyk
7. Explain how updating dependencies reduces risk

## Key Learning Message

This project teaches that security is not only about the code we write.

It is also about the libraries, frameworks, and packages we include in our applications.

## Project Structure

- `app.js`: starts the Express server and returns the demo HTML page
- `package.json`: defines the project and dependencies
- `package-lock.json`: locks dependency versions
- `README.md`: explains how to run the project and use Snyk

## Quick Start Commands

If someone only wants the exact commands:

```bash
npm install
npm start
```

For Snyk:

```bash
npm install -g snyk
snyk auth
snyk test
```

## Important Note

This project is intentionally vulnerable and should be used only for educational, testing, or demonstration environments. It should not be used in production.
