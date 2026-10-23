import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Link } from "expo-router";
import { theme } from "../constants/theme";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.brand}>
              ggstack<Text style={styles.secondary}>.</Text>
            </Text>
            <Text style={styles.badge}>Expo</Text>
          </View>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>● YOUR NEXT CHAPTER STARTS HERE</Text>
            <Text accessibilityRole="header" style={styles.title}>
              Good foundations.{"\n"}
              <Text style={styles.primary}>Great possibilities.</Text>
            </Text>
            <Text style={styles.description}>
              A little less setup. A lot more building.{"\n"}Your{" "}
              {"{{APP_NAME}}"} app is ready for whatever comes next.
            </Text>
            <Link
              href="https://github.com/gg-open-source/ggstack/blob/main/apps/docs/guide/getting-started.md"
              asChild
            >
              <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Start building ↗</Text>
              </Pressable>
            </Link>
            <View
              style={styles.stack}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              <View style={styles.orbit} />
              <View style={[styles.orbit, styles.innerOrbit]} />
              <View style={[styles.layer, styles.bottomLayer]} />
              <View style={[styles.layer, styles.middleLayer]} />
              <View style={[styles.layer, styles.topLayer]}>
                <Text style={styles.monogram}>gg.</Text>
              </View>
            </View>
          </View>
          <Text style={styles.sectionLabel}>
            FROM STARTER TO SOMETHING SPECIAL
          </Text>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>01 / MAKE IT YOURS</Text>
            <Text style={styles.cardTitle}>Your code. Your canvas.</Text>
            <Text style={styles.description}>
              Open app/index.tsx and make your first edit. This is where your
              idea takes shape.
            </Text>
            <Text style={styles.note}>● Ready when you are</Text>
          </View>
          <Link href="https://docs.expo.dev/" asChild>
            <Pressable
              style={StyleSheet.flatten([styles.card, styles.frameworkCard])}
            >
              <Text style={[styles.cardLabel, styles.secondary]}>
                02 / FIND YOUR FLOW ↗
              </Text>
              <Text style={styles.cardTitle}>Meet your framework.</Text>
              <Text style={styles.description}>
                Explore the Expo docs. All the building blocks to turn your next
                idea into a real thing.
              </Text>
              <Text style={[styles.note, styles.secondary]}>
                Explore Expo →
              </Text>
            </Pressable>
          </Link>
          <Link
            href="https://github.com/gg-open-source/ggstack/blob/main/apps/docs/guide/cli.md"
            asChild
          >
            <Pressable
              style={StyleSheet.flatten([styles.card, styles.stackCard])}
            >
              <Text style={[styles.cardLabel, styles.tertiary]}>
                03 / GROW YOUR STACK ↗
              </Text>
              <Text style={styles.cardTitle}>Room for what’s next.</Text>
              <Text style={styles.description}>
                More apps, your favorite tools, one workspace. Build a stack
                that grows with your ambition.
              </Text>
              <Text style={[styles.note, styles.tertiary]}>
                Explore GGStack →
              </Text>
            </Pressable>
          </Link>
          <Text style={styles.footer}>A good start changes everything.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.background },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 28 },
  container: { width: "100%", maxWidth: 680, alignSelf: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  brand: {
    color: theme.text,
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -1,
  },
  primary: { color: theme.primary },
  secondary: { color: theme.secondary },
  tertiary: { color: theme.tertiary },
  badge: {
    color: theme.primary,
    backgroundColor: theme.surfacePrimary,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
    fontSize: 11,
  },
  hero: { paddingTop: 42 },
  eyebrow: {
    color: theme.secondary,
    fontSize: 9,
    letterSpacing: 1,
    marginBottom: 22,
  },
  title: {
    color: theme.text,
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: -1.5,
    lineHeight: 41,
  },
  description: {
    color: theme.muted,
    fontSize: 14,
    lineHeight: 24,
    marginTop: 14,
  },
  button: {
    alignSelf: "flex-start",
    marginTop: 26,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderColor: theme.primary,
    borderRadius: 10,
    backgroundColor: theme.primaryStrong,
  },
  buttonText: { color: theme.onPrimary, fontSize: 15, fontWeight: "600" },
  stack: {
    height: 270,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 24,
  },
  orbit: {
    position: "absolute",
    width: 245,
    height: 245,
    borderWidth: 1,
    borderRadius: 125,
    borderColor: theme.border,
    backgroundColor: theme.surfacePrimary,
  },
  innerOrbit: {
    width: 195,
    height: 195,
    borderRadius: 100,
    borderColor: theme.primary,
    borderStyle: "dashed",
    backgroundColor: theme.background,
  },
  layer: {
    position: "absolute",
    width: 122,
    height: 122,
    borderRadius: 20,
    transform: [{ rotate: "-30deg" }, { skewX: "12deg" }, { skewY: "12deg" }],
    borderWidth: 1,
  },
  bottomLayer: {
    top: 110,
    backgroundColor: theme.surfacePrimary,
    borderColor: theme.primary,
  },
  middleLayer: {
    top: 79,
    backgroundColor: theme.secondary,
    borderColor: theme.onPrimary,
  },
  topLayer: {
    top: 48,
    backgroundColor: theme.primaryStrong,
    borderColor: theme.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  monogram: {
    fontSize: 46,
    fontWeight: "800",
    letterSpacing: -4,
    color: theme.onPrimary,
    transform: [{ skewY: "-12deg" }, { skewX: "-12deg" }, { rotate: "30deg" }],
  },
  sectionLabel: {
    color: theme.muted,
    fontSize: 9,
    letterSpacing: 1,
    marginBottom: 18,
  },
  card: {
    padding: 24,
    backgroundColor: theme.surfacePrimary,
    borderColor: theme.border,
    borderWidth: 1,
    borderTopWidth: 2,
    borderTopColor: theme.primary,
    borderRadius: 16,
    marginBottom: 14,
  },
  frameworkCard: {
    backgroundColor: theme.surfaceSecondary,
    borderTopColor: theme.secondary,
  },
  stackCard: {
    backgroundColor: theme.surfaceTertiary,
    borderTopColor: theme.tertiary,
  },
  cardLabel: { color: theme.primary, fontSize: 10, letterSpacing: 1 },
  cardTitle: {
    color: theme.text,
    marginTop: 22,
    fontSize: 20,
    fontWeight: "600",
    letterSpacing: -0.5,
  },
  note: { color: theme.primary, fontSize: 11, marginTop: 24 },
  footer: {
    color: theme.muted,
    fontSize: 11,
    marginTop: 20,
    paddingTop: 22,
    borderTopColor: theme.border,
    borderTopWidth: 1,
  },
});
