import { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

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

export default function ExploreScreen() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<string[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState<number | null>(null);

  function addTodo() {
    if (!task.trim()) return;
    setTodos([...todos, task]);
    setTask("");
  }

  function removeTodo(index: number) {
    setTodos(todos.filter((_, i) => i !== index));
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
      <Text style={styles.pageTitle}>Student Workspace</Text>
      <Text style={styles.subtitle}>Manage tasks and complete professor quizzes.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>To-Do List</Text>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Add a new task..."
            placeholderTextColor="#64748B"
            value={task}
            onChangeText={setTask}
          />

          <TouchableOpacity style={styles.addButton} onPress={addTodo}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {todos.length === 0 ? (
          <Text style={styles.emptyText}>No tasks added yet.</Text>
        ) : (
          todos.map((item, index) => (
            <View key={index} style={styles.todoItem}>
              <Text style={styles.todoText}>{item}</Text>

              <TouchableOpacity onPress={() => removeTodo(index)}>
                <Text style={styles.deleteText}>Remove</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Professor Quiz</Text>
        <Text style={styles.quizIntro}>Answer the questions below and submit your quiz.</Text>

        {quizQuestions.map((item, index) => (
          <View key={index} style={styles.questionBox}>
            <Text style={styles.questionText}>
              {index + 1}. {item.question}
            </Text>

            {item.options.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.optionButton,
                  selectedAnswers[index] === option && styles.selectedOption,
                ]}
                onPress={() =>
                  setSelectedAnswers({
                    ...selectedAnswers,
                    [index]: option,
                  })
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedAnswers[index] === option && styles.selectedOptionText,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <TouchableOpacity style={styles.submitButton} onPress={submitQuiz}>
          <Text style={styles.submitText}>Submit Quiz</Text>
        </TouchableOpacity>

        {score !== null && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>
              Your score: {score}/{quizQuestions.length}
            </Text>
          </View>
        )}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
    padding: 20,
  },
  pageTitle: {
    color: "#F8FAFC",
    fontSize: 32,
    fontWeight: "900",
    marginTop: 10,
  },
  subtitle: {
    color: "#94A3B8",
    marginTop: 8,
    marginBottom: 20,
    lineHeight: 22,
  },
  card: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 14,
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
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
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
  },
  emptyText: {
    color: "#64748B",
    marginTop: 16,
  },
  todoItem: {
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  todoText: {
    color: "#E5E7EB",
    flex: 1,
    fontWeight: "700",
  },
  deleteText: {
    color: "#EF4444",
    fontWeight: "800",
  },
  quizIntro: {
    color: "#94A3B8",
    marginBottom: 16,
    lineHeight: 22,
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
  },
  selectedOption: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  optionText: {
    color: "#CBD5E1",
    fontWeight: "700",
  },
  selectedOptionText: {
    color: "#FFFFFF",
  },
  submitButton: {
    backgroundColor: "#22C55E",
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
    padding: 14,
    borderRadius: 16,
    marginTop: 14,
  },
  resultText: {
    color: "#BBF7D0",
    textAlign: "center",
    fontWeight: "900",
  },
});