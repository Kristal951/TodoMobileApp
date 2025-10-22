import React, { useState, useEffect } from "react";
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
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TaskBar from "../components/TaskBar";

export default function Index() {
  const [task, setTask] = useState("");
  const [allTasks, setAllTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const STORAGE_KEY = "@todo_list";

  const dismissKeyboard = () => Keyboard.dismiss();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setAllTasks(JSON.parse(jsonValue));
      }
    } catch (error) {
      console.log("Error loading tasks:", error);
    }
  };
  const saveTasks = async (tasks) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.log("Error saving tasks:", error);
    }
  };

  const handleAddTask = () => {
    const newTask = task.trim();
    if (newTask === "") return;

    if (allTasks.includes(newTask) && editIndex === null) {
      alert("Task already exists!");
      return;
    }

    let updatedTasks;
    if (editIndex !== null) {
      updatedTasks = [...allTasks];
      updatedTasks[editIndex] = newTask;
      setEditIndex(null);
    } else {
      updatedTasks = [...allTasks, newTask];
    }

    setAllTasks(updatedTasks);
    saveTasks(updatedTasks);

    setTask("");
    dismissKeyboard();
  };

  const handleDelete = (index) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updated = [...allTasks];
          updated.splice(index, 1);
          setAllTasks(updated);
          saveTasks(updated);
        },
      },
    ]);
  };

  const handleEdit = (index, newText) => {
    const updated = [...allTasks];
    updated[index] = newText;
    setAllTasks(updated);
    saveTasks(updated);
  };

  const handleClearAll = () => {
    Alert.alert("Clear All", "Delete all tasks?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete All",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem(STORAGE_KEY);
          setAllTasks([]);
        },
      },
    ]);
  };

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 10}
      >
        <StatusBar barStyle="dark-content" />

        <View style={styles.headerRow}>
          <Text style={styles.title}>Today's Todo</Text>
          {allTasks.length > 0 && (
            <TouchableOpacity onPress={handleClearAll}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.bottomBar}>
          <TextInput
            style={styles.input}
            placeholder={
              editIndex !== null ? "Edit your task..." : "Write your task"
            }
            placeholderTextColor="#999"
            value={task}
            onChangeText={setTask}
          />
          <TouchableOpacity style={styles.button} onPress={handleAddTask}>
            <Text style={styles.buttonText}>
              {editIndex !== null ? "✔" : "+"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.taskContainer}>
            {allTasks.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No Task Today!</Text>
              </View>
            ) : (
              allTasks.map((item, index) => (
                <TaskBar
                  key={index}
                  text={item}
                  onDelete={() => handleDelete(index)}
                  onEdit={(newText) => handleEdit(index, newText)}
                />
              ))
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
    marginTop: 15,
  },
  title: {
    fontWeight: "bold",
    fontSize: 30,
    color: "#0a6ea9",
    marginBottom: 15,
  },
  clearText: {
    color: "red",
    fontSize: 14,
    fontWeight: "500",
  },
  content: {
    flexGrow: 1,
    padding: 16,
  },
  taskContainer: {
    gap: 15,
    paddingTop: 15,
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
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
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  emptyText: {
    color: "#999",
    fontSize: 16,
    fontStyle: "italic",
  },
});
