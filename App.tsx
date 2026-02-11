import { StyleSheet, Text, View } from 'react-native';
import AddTodo from './components/addTodo';
import TodoItems from './components/TodoItems';
import { useTodos } from './hooks/useTodos';

export default function App() {
  const { todos, addTodo, toggleTodo } = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <AddTodo onAddTodo={addTodo} />
      <TodoItems todos={todos} onToggleTodo={toggleTodo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});