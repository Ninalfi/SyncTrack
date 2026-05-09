import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

const projects = [
  { id: 1, title: "Solar System Diorama", subject: "Science", dueDate: "2024-05-15", progress: 75, status: "In Progress" },
  { id: 2, title: "Historical Timeline App", subject: "History", dueDate: "2024-06-01", progress: 60, status: "Pending Update" },
  { id: 3, title: "Weather Tracking App", subject: "ICT", dueDate: "2024-06-20", progress: 40, status: "Needs Attention" },
];

export default function HomeScreen() {
  const totalProjects = projects.length;
  const pendingProjects = projects.filter((project) => project.progress < 80).length;
  const averageProgress = Math.round(
    projects.reduce((sum, project) => sum + project.progress, 0) / projects.length
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.appName}>SyncTrack</Text>
        <Text style={styles.title}>Manage Projects Smarter</Text>
        <Text style={styles.subtitle}>
          Track student progress, monitor deadlines, and review updates in one clean dashboard.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/(tabs)/dashboard")}
        >
          <Text style={styles.buttonText}>View Dashboard</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalProjects}</Text>
          <Text style={styles.statLabel}>Total Projects</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pendingProjects}</Text>
          <Text style={styles.statLabel}>Need Review</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{averageProgress}%</Text>
          <Text style={styles.statLabel}>Avg Progress</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.cardTitle}>Active Projects</Text>
          <Text style={styles.sectionLink}>View all</Text>
        </View>

        {projects.map((project) => (
          <View key={project.id} style={styles.projectCard}>
            <View style={styles.projectHeader}>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectProgress}>{project.progress}%</Text>
            </View>

            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${project.progress}%` }]} />
            </View>

            <View style={styles.projectFooter}>
              <Text style={styles.tag}>{project.subject}</Text>
              <Text style={styles.dueDate}>Due {project.dueDate}</Text>
            </View>

            <Text
              style={[
                styles.status,
                project.progress < 60 && styles.statusDanger,
                project.progress >= 80 && styles.statusGood,
              ]}
            >
              {project.status}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
    padding: 18,
  },
  hero: {
    backgroundColor: "#111827",
    padding: 24,
    borderRadius: 26,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  appName: {
    color: "#60A5FA",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 12,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 31,
    fontWeight: "900",
    lineHeight: 37,
  },
  subtitle: {
    color: "#CBD5E1",
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
    marginBottom: 22,
  },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 16,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "900",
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
    padding: 16,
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
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 22,
    padding: 16,
    marginBottom: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  cardTitle: {
    color: "#F8FAFC",
    fontSize: 20,
    fontWeight: "900",
  },
  sectionLink: {
    color: "#60A5FA",
    fontSize: 13,
    fontWeight: "800",
  },
  projectCard: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  projectTitle: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "900",
    flex: 1,
  },
  projectProgress: {
    color: "#60A5FA",
    fontSize: 14,
    fontWeight: "900",
  },
  progressBg: {
    height: 8,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    marginTop: 12,
  },
  progressFill: {
    height: 8,
    backgroundColor: "#2563EB",
    borderRadius: 20,
  },
  projectFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
  tag: {
    color: "#E5E7EB",
    backgroundColor: "#1E293B",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    overflow: "hidden",
    fontSize: 11,
    fontWeight: "800",
  },
  dueDate: {
    color: "#94A3B8",
    fontSize: 12,
  },
  status: {
    color: "#F59E0B",
    marginTop: 10,
    fontSize: 12,
    fontWeight: "900",
  },
  statusDanger: {
    color: "#EF4444",
  },
  statusGood: {
    color: "#22C55E",
  },
  bottomSpace: {
    height: 100,
  },
});