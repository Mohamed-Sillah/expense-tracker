import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import ExpenseItem from '../components/ExpenseItem';
import { CATEGORIES } from '../utils/categories';

export default function ExpenseListScreen({ expenses }) {
  // Group expenses by category into sections for SectionList
  const sections = CATEGORIES.map((cat) => ({
    title: cat,
    data: expenses.filter((e) => e.category === cat),
  })).filter((section) => section.data.length > 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expenses</Text>

      {expenses.length === 0 ? (
        <Text style={styles.empty}>No expenses added yet.</Text>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ExpenseItem expense={item} />}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={styles.sectionHeader}>{title}</Text>
          )}
        />
      )}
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
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
    backgroundColor: '#f2f2f2',
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginTop: 8,
  },
  empty: {
    fontSize: 16,
    color: '#888',
    marginTop: 40,
    textAlign: 'center',
  },
});
