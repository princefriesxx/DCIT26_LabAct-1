// App.js (copy this into Snack.expo.io)
import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Student Profile</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Prince Joshua Reyes</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Age:</Text>
          <Text style={styles.value}>20</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Course / Year / Section:</Text>
          <Text style={styles.value}>BSCS / 3rd Year / 3-4</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About me</Text>
          <Text style={styles.paragraph}>
            I currently enjoy my free time watching BL shows and playing games online while also balancing school, work, and life.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <Text style={styles.paragraph}>
            Survived the 1st and 2nd year. eme
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <Text style={styles.paragraph}>
            Python · Java · Basic HTML/CSS
          </Text>
        </View>

        <Text style={styles.footer}>Designed with Expo Snack</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: "#F3F6FF",
    alignItems: "center",
    minHeight: "100%",
  },
  card: {
    width: "100%",
    maxWidth: 480,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    marginBottom: 8,
    flexWrap: "wrap",
  },
  label: {
    fontWeight: "700",
    width: 150,
  },
  value: {
    flex: 1,
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontWeight: "700",
    marginBottom: 4,
  },
  paragraph: {
    lineHeight: 20,
  },
  footer: {
    marginTop: 16,
    textAlign: "center",
    color: "#666",
    fontSize: 12,
  },
});
