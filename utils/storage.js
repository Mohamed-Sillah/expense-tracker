import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@expenses';

// Load all expenses from local storage
export async function getExpenses() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json != null ? JSON.parse(json) : [];
  } catch (e) {
    console.error('Failed to load expenses', e);
    return [];
  }
}

// Save the full expenses array to local storage
export async function saveExpenses(expenses) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (e) {
    console.error('Failed to save expenses', e);
  }
}

// Add a single new expense and persist it
export async function addExpense(expense, currentExpenses) {
  const updated = [...currentExpenses, expense];
  await saveExpenses(updated);
  return updated;
}
