import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { projects, getProjectStatus } from "../../data/projects";

export default function ProjectDetailsScreen() {
  const { id } = useLocalSearchParams();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Project not found</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const status = getProjectStatus(project.progress);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.headerCard}>
        <Text style={styles.subject}>{project.subject}</Text>
        <Text style={styles.title}>{project.title}</Text>
        <Text style={styles.description}>{project.description}</Text>

        <View style={styles.statusRow}>
          <Text
            style={[
              styles.status,
              status === "Completed" && styles.goodText,
              status === "On Track" && styles.goodText,
              status === "Attention" && styles.dangerText,
            ]}
          >
            {status}
          </Text>

          <Text style={styles.progressText}>{project.progress}% Complete</Text>
        </View>

        <View style={styles.progressBg}>
          <View
            style={[
              styles.progressFill,
              { width: `${project.progress}%` },
              status === "Completed" && styles.progressGood,
              status === "On Track" && styles.progressGood,
              status === "Attention" && styles.progressDanger,
            ]}
          />
        </View>
      </View>

      <View style={styles.infoGrid}>
        <InfoCard label="Due Date" value={project.dueDate} />
        <InfoCard label="Professor" value={project.professor} />
        <InfoCard label="Students" value={`${project.students}`} />
        <InfoCard label="Priority" value={project.priority} />
        <InfoCard
          label="Milestones"
          value={`${project.completedMilestones}/${project.totalMilestones}`}
        />
        <InfoCard label="Updates" value={`${project.submittedUpdates}`} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Project Tasks</Text>

        {project.tasks.map((task) => (
          <View key={task.id} style={styles.taskItem}>
            <View
              style={[
                styles.taskStatus,
                task.completed && styles.taskCompleted,
              ]}
            />

            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.taskText,
                  task.completed && styles.completedTaskText,
                ]}
              >
                {task.title}
              </Text>

              <Text
                style={[
                  styles.taskSubtext,
                  task.completed
                    ? styles.completedSubtext
                    : styles.pendingSubtext,
                ]}
              >
                {task.completed ? "Completed" : "Pending"}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Project Summary</Text>

        <Text style={styles.summaryText}>
          This project is managed by {project.professor}. There are{" "}
          {project.students} students assigned, with {project.submittedUpdates}{" "}
          submitted updates so far.
        </Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Submit Progress Update</Text>
      </TouchableOpacity>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
    padding: 20,
  },

  backText: {
    color: "#60A5FA",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 18,
  },

  headerCard: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 26,
    padding: 22,
    marginBottom: 18,
  },

  subject: {
    color: "#60A5FA",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 10,
  },

  title: {
    color: "#F8FAFC",
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 36,
  },

  description: {
    color: "#CBD5E1",
    marginTop: 12,
    lineHeight: 22,
  },

  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  status: {
    color: "#F59E0B",
    fontWeight: "900",
  },

  progressText: {
    color: "#F8FAFC",
    fontWeight: "900",
  },

  goodText: {
    color: "#22C55E",
  },

  dangerText: {
    color: "#EF4444",
  },

  progressBg: {
    height: 10,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    marginTop: 12,
  },

  progressFill: {
    height: 10,
    backgroundColor: "#F59E0B",
    borderRadius: 20,
  },

  progressGood: {
    backgroundColor: "#22C55E",
  },

  progressDanger: {
    backgroundColor: "#EF4444",
  },

  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 18,
  },

  infoCard: {
    width: "48%",
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 18,
    padding: 16,
  },

  infoLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "800",
  },

  infoValue: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "900",
    marginTop: 6,
  },

  card: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
  },

  cardTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 14,
  },

  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
  },

  taskStatus: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#F59E0B",
  },

  taskCompleted: {
    backgroundColor: "#22C55E",
  },

  taskText: {
    color: "#E5E7EB",
    fontWeight: "800",
    flex: 1,
  },

  completedTaskText: {
    textDecorationLine: "line-through",
    color: "#64748B",
  },

  taskSubtext: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "700",
  },

  completedSubtext: {
    color: "#22C55E",
  },

  pendingSubtext: {
    color: "#F59E0B",
  },

  summaryText: {
    color: "#CBD5E1",
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "900",
  },
});