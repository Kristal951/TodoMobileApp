import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

const TaskBar = ({ text, onDelete, onEdit }) => {
  const [marked, setMarked] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(text);

  const handleMarkToggle = () => {
    setMarked(!marked);
  };

  const handleSaveEdit = () => {
    const trimmed = editedText.trim();
    if (trimmed === "") {
      Alert.alert("Invalid", "Task cannot be empty");
      return;
    }
    onEdit(trimmed);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedText(text);
    setIsEditing(false);
  };

  return (
    <View style={[styles.container, marked && styles.markedContainer]}>
      <View style={styles.leftView}>
        <TouchableOpacity
          style={[styles.square, marked && styles.squareMarked]}
          onPress={handleMarkToggle}
        />
        {isEditing ? (
          <View style={styles.editingContainer}>
            <TextInput
              value={editedText}
              onChangeText={setEditedText}
              onSubmitEditing={handleSaveEdit}
              style={styles.input}
              autoFocus
            />
            <View style={styles.editButtons}>
              <TouchableOpacity onPress={handleSaveEdit}>
                <MaterialCommunityIcons
                  name="check"
                  size={22}
                  color="limegreen"
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCancelEdit}>
                <MaterialCommunityIcons name="close" size={22} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <Text style={[styles.todoText, marked && styles.todoTextMarked]}>
            {editedText}
          </Text>
        )}
      </View>

      <View style={styles.rightView}>
        {!marked && !isEditing && (
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Entypo name="edit" size={22} color="white" />
          </TouchableOpacity>
        )}

        {marked && (
          <TouchableOpacity onPress={onDelete}>
            <MaterialCommunityIcons name="delete" size={22} color="white" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0a6ea9",
    width: "100%",
    borderRadius: 10,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  markedContainer: {
    backgroundColor: "#094f77",
  },
  leftView: {
    flex: 1,
    height: "100%",
    padding: 2,
    alignItems: "center",
    flexDirection: "row",
    gap: 15,
  },
  editingContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  editButtons: {
    flexDirection: "row",
    gap: 8,
  },
  rightView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  todoText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  todoTextMarked: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  square: {
    width: 20,
    height: 20,
    backgroundColor: "white",
    borderRadius: 2,
  },
  squareMarked: {
    backgroundColor: "limegreen",
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    color: "#0a6ea9",
    paddingHorizontal: 8,
    borderRadius: 6,
    fontSize: 16,
  },
});

export default TaskBar;
