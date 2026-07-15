# Expense Tracker (React Native / Expo)

A mobile app that strictly implements 3 required features:
1. **Add expenses**
2. **Categorize expenses** (fixed categories: Food, Transport, Bills, Shopping, Other)
3. **View total expenses** (overall + per category)

## Links

- **Source Code (GitHub):** https://github.com/Mohamed-Sillah/expense-tracker
- **Website URL (web preview):** https://sillahexpense-tracker.netlify.app

> **Note:** This project is a **mobile application** built with React Native and Expo, intended to run on a phone via the Expo Go app. The Netlify link above is a **web preview only**, provided for convenience so the app can be accessed remotely before the exam without a physical device. The actual mobile app will be demonstrated live during the exam using Expo Go (via `npx expo start`).

## Setup

1. Make sure you have Node.js and Expo CLI available (`npx expo` works without global install).
2. Clone or unzip this project, then from the project folder run:

```bash
npm install
npx expo start
```

3. Scan the QR code with the **Expo Go** app on your phone, or press `a` / `i` in the terminal to launch an Android/iOS simulator.

## Project Structure

```
App.js                        - main app, simple tab switcher (Add / Expenses / Totals)
/screens
  AddExpenseScreen.js          - form to add a new expense
  ExpenseListScreen.js         - list of expenses grouped by category
  TotalsScreen.js               - overall total + totals per category
/components
  CategoryPicker.js            - fixed-category chip selector
  ExpenseItem.js                - single expense row
/utils
  categories.js                 - fixed category list
  storage.js                    - AsyncStorage read/write helpers
```

## Notes

- Data is stored locally on-device using AsyncStorage — no backend or login required.
- Categories are a fixed predefined list (not user-editable), per project scope.
- No features beyond the 3 core requirements were added, to stay within project scope.
- Web export (`npx expo export --platform web`) is deployed to Netlify for remote preview access only; the primary deliverable is the mobile app.