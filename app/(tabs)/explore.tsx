import { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const quizQuestions = [
  {
    question: "What does CPU stand for?",
    options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit"],
    answer: "Central Processing Unit",
  },
  {
    question: "Which one is an operating system?",
    options: ["Google Chrome", "Microsoft Word", "Windows"],
    answer: "Windows",
  },
  {
    question: "What is RAM used for?",
    options: ["Temporary memory", "Printing documents", "Charging laptop"],
    answer: "Temporary memory",
  },
];

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function ExploreScreen() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Review Solar System Diorama update", completed: false },
    { id: 2, title: "Prepare notes for History project", completed: true },
  ]);

  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState<number | null>(null);

  const completedTasks = todos.filter((todo) => todo.completed).length;
  const pendingTasks = todos.length - completedTasks;

  function addTodo() {
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setTask("");
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function removeTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos(todos.filter((todo) => !todo.completed));
  }

  function submitQuiz() {
    let total = 0;

    quizQuestions.forEach((item, index) => {
      if (selectedAnswers[index] === item.answer) {
        total++;
      }
    });

    setScore(total);
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Workspace</Text>
        <Text style={styles.subtitle}>
          Organise your tasks and complete professor quizzes.
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{todos.length}</Text>
          <Text style={styles.statLabel}>Total Tasks</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pendingTasks}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{completedTasks}</Text>
          <Text style={styles.statLabel}>Done</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.cardTitle}>To-Do List</Text>
            <Text style={styles.cardSubtitle}>Track your study and project tasks</Text>
          </View>

          {completedTasks > 0 && (
            <TouchableOpacity onPress={clearCompleted}>
              <Text style={styles.clearText}>Clear done</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Add a new task..."
            placeholderTextColor="#64748B"
            value={task}
            onChangeText={setTask}
            onSubmitEditing={addTodo}
          />

          <TouchableOpacity style={styles.addButton} onPress={addTodo}>
            <Ionicons name="add" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {todos.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="checkmark-done-circle-outline" size={34} color="#64748B" />
            <Text style={styles.emptyText}>No tasks yet. Add your first task above.</Text>
          </View>
        ) : (
          todos.map((todo) => (
            <View key={todo.id} style={styles.todoItem}>
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  todo.completed && styles.checkboxChecked,
                ]}
                onPress={() => toggleTodo(todo.id)}
              >
                {todo.completed && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.todoContent}
                onPress={() => toggleTodo(todo.id)}
              >
                <Text
                  style={[
                    styles.todoText,
                    todo.completed && styles.todoTextCompleted,
                  ]}
                >
                  {todo.title}
                </Text>

                <Text
                  style={[
                    styles.todoStatus,
                    todo.completed ? styles.doneText : styles.pendingText,
                  ]}
                >
                  {todo.completed ? "Marked as completed" : "Not marked yet"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => removeTodo(todo.id)}>
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.cardTitle}>Professor Quiz</Text>
            <Text style={styles.cardSubtitle}>Complete assigned knowledge checks</Text>
          </View>

          <View style={styles.quizBadge}>
            <Text style={styles.quizBadgeText}>{quizQuestions.length} Questions</Text>
          </View>
        </View>

        {quizQuestions.map((item, index) => (
          <View key={index} style={styles.questionBox}>
            <Text style={styles.questionText}>
              {index + 1}. {item.question}
            </Text>

            {item.options.map((option) => {
              const selected = selectedAnswers[index] === option;

              return (
                <TouchableOpacity
                  key={option}
                  style={[styles.optionButton, selected && styles.selectedOption]}
                  onPress={() =>
                    setSelectedAnswers({
                      ...selectedAnswers,
                      [index]: option,
                    })
                  }
                >
                  <View style={[styles.radioCircle, selected && styles.radioSelected]}>
                    {selected && <View style={styles.radioDot} />}
                  </View>

                  <Text style={[styles.optionText, selected && styles.selectedOptionText]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}

        <TouchableOpacity style={styles.submitButton} onPress={submitQuiz}>
          <Text style={styles.submitText}>Submit Quiz</Text>
        </TouchableOpacity>

        {score !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              Score: {score}/{quizQuestions.length}
            </Text>
            <Text style={styles.resultSubText}>
              {score === quizQuestions.length
                ? "Excellent work!"
                : "Review your answers and try again."}
            </Text>
          </View>
        )}
      </View>

      <View style={{ height: 110 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
    padding: 20,
  },
  header: {
    marginTop: 8,
    marginBottom: 18,
  },
  pageTitle: {
    color: "#F8FAFC",
    fontSize: 34,
    fontWeight: "900",
  },
  subtitle: {
    color: "#94A3B8",
    marginTop: 8,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 18,
    padding: 15,
  },
  statNumber: {
    color: "#F8FAFC",
    fontSize: 24,
    fontWeight: "900",
  },
  statLabel: {
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 5,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
    alignItems: "flex-start",
  },
  cardTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "900",
  },
  cardSubtitle: {
    color: "#94A3B8",
    marginTop: 4,
    fontSize: 13,
  },
  clearText: {
    color: "#60A5FA",
    fontWeight: "800",
    fontSize: 12,
    marginTop: 5,
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: "#F8FAFC",
  },
  addButton: {
    width: 50,
    height: 50,
    backgroundColor: "#2563EB",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyBox: {
    alignItems: "center",
    padding: 24,
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 18,
    backgroundColor: "#020617",
  },
  emptyText: {
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },
  todoItem: {
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 18,
    padding: 14,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#475569",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },
  todoContent: {
    flex: 1,
  },
  todoText: {
    color: "#E5E7EB",
    fontWeight: "800",
    fontSize: 14,
  },
  todoTextCompleted: {
    color: "#64748B",
    textDecorationLine: "line-through",
  },
  todoStatus: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "700",
  },
  doneText: {
    color: "#22C55E",
  },
  pendingText: {
    color: "#F59E0B",
  },
  quizBadge: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  quizBadgeText: {
    color: "#CBD5E1",
    fontSize: 11,
    fontWeight: "900",
  },
  questionBox: {
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  questionText: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 12,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 14,
    padding: 13,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  selectedOption: {
    backgroundColor: "#172554",
    borderColor: "#2563EB",
  },
  optionText: {
    color: "#CBD5E1",
    fontWeight: "700",
    flex: 1,
  },
  selectedOptionText: {
    color: "#FFFFFF",
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#64748B",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: "#60A5FA",
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#60A5FA",
  },
  submitButton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 16,
    marginTop: 8,
  },
  submitText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
  },
  resultBox: {
    backgroundColor: "#052E16",
    borderWidth: 1,
    borderColor: "#22C55E",
    padding: 15,
    borderRadius: 16,
    marginTop: 14,
  },
  resultText: {
    color: "#BBF7D0",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
  },
  resultSubText: {
    color: "#86EFAC",
    textAlign: "center",
    marginTop: 4,
    fontWeight: "700",
  },
});