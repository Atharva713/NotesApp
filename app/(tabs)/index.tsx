import { Image } from "expo-image";
import {
  Platform,
  StyleSheet,
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Button,
} from "react-native";
import React, { useState } from "react";
import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";
import { ScreenStackHeaderBackButtonImage } from "react-native-screens";
type Note = {
  id: string | number;
  title: string;
  note: string;
};

export default function HomeScreen() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "random",
      title: "Heading 1",
      note: "Information 1",
    },
    {
      id: "random2",
      title: "Heading 2",
      note: "Information 2",
    },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newText, setNewText] = useState("");
  const createNote = () => {
    let newNote = {
      title: newTitle,
      id: new Date().getUTCSeconds(),
      note: newText,
    };
    setNotes([...notes, newNote]);
    setNewTitle("");
  };
  function deleteNote(id: string | number) {
    let newNotes = notes.filter((note) => note.id !== id);
    setNotes(newNotes);
  }

  return (
    <ScrollView style={styles.container}>
      <View>
        <Text style={styles.heading}>Notes</Text>
        <TextInput
          value={newTitle}
          onChangeText={setNewTitle}
          style={styles.input}
          multiline
          placeholder="Enter heading..."
        ></TextInput>
        <TextInput
          value={newText}
          onChangeText={setNewText}
          style={styles.input2}
          multiline
          placeholder="Enter note..."
        ></TextInput>
        <TouchableOpacity
          onPress={createNote}
          style={styles.button}
          disabled={newTitle.length < 3 || newText.length < 3}
        >
          Save
        </TouchableOpacity>
      </View>
      <View>
        {notes.map((note: Note) => {
          return (
            <TouchableOpacity style={styles.note}>
              <View key={note.id}>
                <Text>{note.title}</Text>
                <Text>{note.note}</Text>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteNote(note.id)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  fill="currentColor"
                  className="bi bi-trash"
                  viewBox="0 0 26 26"
                >
                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                </svg>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 100,
    width: 800,
    margin: "auto",
    borderWidth: 1,
    padding: 10,
    textAlignVertical: "top",
    fontSize: 20,
  },
  heading: {
    textAlign: "center",
    fontSize: 40,
    fontWeight: "bold",
    marginTop: 20,
    backgroundColor: "#00c3ffff",
    width: "30%",
    margin: "auto",
  },
  button: {
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
    margin: "auto",
    height: 75,
    width: 150,
    padding: 20,
    textAlign: "center",
    marginTop: 30,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 20,
  },
  note: {
    borderStyle: "solid",
    borderWidth: 5,
    borderColor: "#000000",
    borderRadius: 10,
    margin: "auto",
    padding: 20,
    marginTop: 30,
    width: 800,
    fontSize: 20,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  container: {
    overflow: "scroll",
  },
  input2: {
    height: 600,
    width: 800,
    margin: "auto",
    borderWidth: 1,
    padding: 10,
    textAlignVertical: "top",
    fontSize: 20,
  },
  deleteButton: {
    display: "flex",
  },
});
