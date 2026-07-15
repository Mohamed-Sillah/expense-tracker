import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import AddExpenseScreen from './screens/AddExpenseScreen';
import ExpenseListScreen from './screens/ExpenseListScreen';
import TotalsScreen from './screens/TotalsScreen';
import { getExpenses, saveExpenses } from './utils/storage';

const TABS = [
  { key: 'add', label: 'Add' },
  { key: 'list', label: 'Expenses' },
  { key: 'totals', label: 'Totals' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('add');
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load persisted expenses on app start
  useEffect(() => {
    (async () => {
      const stored = await getExpenses();
      setExpenses(stored);
      setLoaded(true);
    })();
  }, []);

  // Add a new expense and persist the updated list
  async function handleAddExpense(newExpense) {
    const updated = [...expenses, newExpense];
    setExpenses(updated);
    await saveExpenses(updated);
    setActiveTab('list');
  }

  if (!loaded) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.centered}>
          <Text>Loading...</Text>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {activeTab === 'add' && <AddExpenseScreen onAddExpense={handleAddExpense} />}
          {activeTab === 'list' && <ExpenseListScreen expenses={expenses} />}
          {activeTab === 'totals' && <TotalsScreen expenses={expenses} />}
        </View>

        <View style={styles.tabBar}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabButton}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === tab.key && styles.tabLabelActive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 14,
    color: '#888',
    fontWeight: '600',
  },
  tabLabelActive: {
    color: '#2E7D32',
  },
});
