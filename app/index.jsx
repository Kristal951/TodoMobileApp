import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import TaskBar from "../components/TaskBar";

export default function Index() {
  const [task, setTask] = useState("");
  const [allTasks, setAllTasks] = useState([]);

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleAddTask = () => {
    Keyboard.dismiss();
    if (task.trim() !== "") {
      setAllTasks([...allTasks, task]);
      setTask("");
    }
  };

  const completeTask = (i) => {
    let itemsCopy = [...allTasks];
    itemsCopy.splice(i, 1);
    setAllTasks(itemsCopy);
  };
  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 10}
        // style={styles.container}
      >
        <StatusBar barStyle="dark-content" />

        {/* Scrollable Content */}
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Today's Todo</Text>
          <View style={styles.taskContainer}>
            {allTasks.map((task, i) => (
              <TouchableOpacity key={i} onPress={() => completeTask(i)}>
                <TaskBar text={task} />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Bottom Bar */}
        <View style={styles.bottomBar}>
          <TextInput
            style={styles.input}
            placeholder="Write your task"
            placeholderTextColor="#999"
            value={task}
            onChangeText={setTask}
          />

          <TouchableOpacity style={styles.button} onPress={handleAddTask}>
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flexGrow: 1, // Ensures the content scrolls if needed
    padding: 16,
  },
  title: {
    fontWeight: "bold",
    fontSize: 30,
    marginBottom: 16,
    color: "#0a6ea9",
  },
  taskContainer: {
    flex: 1,
    marginBottom: 16,
    gap: 20,
    paddingTop: 15,
  },
  input: {
    flex: 1,
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    color: "#333",
    marginRight: 8,
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#0a6ea9",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
});
