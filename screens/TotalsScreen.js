import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { CATEGORIES } from '../utils/categories';

export default function TotalsScreen({ expenses }) {
  const overallTotal = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = CATEGORIES.map((cat) => {
    const total = expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0);
    return { category: cat, total };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Totals</Text>

      <View style={styles.overallBox}>
        <Text style={styles.overallLabel}>Overall Total</Text>
        <Text style={styles.overallAmount}>Le{overallTotal.toFixed(2)}</Text>
      </View>

      <Text style={styles.subtitle}>By Category</Text>
      <FlatList
        data={categoryTotals}
        keyExtractor={(item) => item.category}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.amount}>Le{item.total.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  overallBox: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  overallLabel: {
    color: '#e0f2e0',
    fontSize: 14,
    fontWeight: '600',
  },
  overallAmount: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  category: {
    fontSize: 16,
    color: '#222',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2E7D32',
  },
});
