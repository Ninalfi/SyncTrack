import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from "react-native";

const projects = [
  { id: 1, title: "Solar System Diorama", subject: "Science", dueDate: "2024-05-15", progress: 75 },
  { id: 2, title: "Historical Timeline App", subject: "History", dueDate: "2024-06-01", progress: 60 },
  { id: 3, title: "Weather Tracking App", subject: "ICT", dueDate: "2024-06-20", progress: 40 },
  { id: 4, title: "Recycling Awareness Campaign", subject: "Environment", dueDate: "2024-07-05", progress: 90 },
];

export default function Dashboard() {
  const totalProjects = projects.length;
  const completed = projects.filter((p) => p.progress >= 80).length;
  const needsAttention = projects.filter((p) => p.progress < 60).length;
  const averageProgress = Math.round(
    projects.reduce((sum, project) => sum + project.progress, 0) / projects.length
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>Welcome back</Text>
          <Text style={styles.title}>Professor</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>P</Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Overall Progress</Text>
        <Text style={styles.summaryNumber}>{averageProgress}%</Text>

        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${averageProgress}%` }]} />
        </View>

        <Text style={styles.summaryText}>
          {needsAttention} project needs attention this week.
        </Text>
      </View>

      <View style={styles.grid}>
        <StatCard title="Projects" value={totalProjects} color="#60A5FA" />
        <StatCard title="Completed" value={completed} color="#22C55E" />
        <StatCard title="Pending" value={totalProjects - completed} color="#F59E0B" />
        <StatCard title="Alerts" value={needsAttention} color="#EF4444" />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active Projects</Text>
        <Text style={styles.viewAll}>View all</Text>
      </View>

      {projects.map((project) => (
        <View key={project.id} style={styles.projectCard}>
          <View style={styles.projectTop}>
            <View>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectMeta}>{project.subject} • Due {project.dueDate}</Text>
            </View>

            <Text
              style={[
                styles.badge,
                project.progress >= 80
                  ? styles.goodBadge
                  : project.progress >= 60
                  ? styles.warningBadge
                  : styles.dangerBadge,
              ]}
            >
              {project.progress >= 80
                ? "On Track"
                : project.progress >= 60
                ? "Review"
                : "Attention"}
            </Text>
          </View>

          <View style={styles.progressBgSmall}>
            <View style={[styles.progressFillSmall, { width: `${project.progress}%` }]} />
          </View>

          <View style={styles.projectBottom}>
            <Text style={styles.projectPercent}>{project.progress}% complete</Text>
            <TouchableOpacity>
              <Text style={styles.details}>Details</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={styles.smartCard}>
        <Text style={styles.sectionTitle}>Smart Insight</Text>
        <Text style={styles.smartText}>
          Weather Tracking App is behind schedule. Send a reminder or request a progress update.
        </Text>

        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Send Reminder</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function StatCard({ title, value, color }: { title: string; value: number; color: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
    padding: 20,
  },
  header: {
    marginTop: 10,
    marginBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  smallText: {
    color: "#94A3B8",
    fontSize: 14,
  },
  title: {
    color: "#F8FAFC",
    fontSize: 34,
    fontWeight: "900",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
  },
  summaryCard: {
    backgroundColor: "#111827",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "#1E293B",
    marginBottom: 18,
  },
  summaryLabel: {
    color: "#94A3B8",
    fontSize: 15,
  },
  summaryNumber: {
    color: "#F8FAFC",
    fontSize: 46,
    fontWeight: "900",
    marginTop: 8,
  },
  progressBg: {
    height: 10,
    backgroundColor: "#1E293B",
    borderRadius: 30,
    marginTop: 14,
  },
  progressFill: {
    height: 10,
    backgroundColor: "#2563EB",
    borderRadius: 30,
  },
  summaryText: {
    color: "#CBD5E1",
    marginTop: 14,
    lineHeight: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 22,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#0F172A",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "900",
  },
  statTitle: {
    color: "#94A3B8",
    marginTop: 4,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
    alignItems: "center",
  },
  sectionTitle: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "900",
  },
  viewAll: {
    color: "#60A5FA",
    fontWeight: "800",
  },
  projectCard: {
    backgroundColor: "#111827",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
    marginBottom: 14,
  },
  projectTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  projectTitle: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "900",
    maxWidth: 190,
  },
  projectMeta: {
    color: "#94A3B8",
    marginTop: 5,
    fontSize: 13,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
  },
  goodBadge: {
    color: "#22C55E",
    backgroundColor: "#052E16",
  },
  warningBadge: {
    color: "#F59E0B",
    backgroundColor: "#451A03",
  },
  dangerBadge: {
    color: "#EF4444",
    backgroundColor: "#450A0A",
  },
  progressBgSmall: {
    height: 8,
    backgroundColor: "#1E293B",
    borderRadius: 30,
    marginTop: 16,
  },
  progressFillSmall: {
    height: 8,
    backgroundColor: "#60A5FA",
    borderRadius: 30,
  },
  projectBottom: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  projectPercent: {
    color: "#CBD5E1",
    fontSize: 13,
    fontWeight: "700",
  },
  details: {
    color: "#60A5FA",
    fontWeight: "900",
  },
  smartCard: {
    backgroundColor: "#172554",
    borderRadius: 24,
    padding: 22,
    marginTop: 10,
    marginBottom: 100,
    borderWidth: 1,
    borderColor: "#2563EB",
  },
  smartText: {
    color: "#DBEAFE",
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 16,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "900",
  },
});