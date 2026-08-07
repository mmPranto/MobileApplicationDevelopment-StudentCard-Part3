import AddStudentForm from "@/components/add-student-form";
import SearchBar from "@/components/search-bar";
import StudentDetail from "@/components/student-detail";
import StudentItem from "@/components/student-item";
import { Student, STUDENTS } from "@/data/student";
import { useState } from "react";
import { FlatList,ScrollView,StyleSheet, View,Text, TouchableOpacity, Pressable } from "react-native";


export default function HomeScreen() {
  const [query, setQuery] = useState<string>("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [students, setStudents] = useState<Student[]>(STUDENTS);
  const [showForm, setShowForm] = useState(false);

  const handleNewStudent = (newStudent: Student) => { 
    setStudents((prev) => [newStudent, ...prev]);
    setShowForm(false);
  };

  if (showForm) {
    return <AddStudentForm onSubmitSuccess={handleNewStudent} />;
  }
  

  const [selectedDepartment, setSelectedDepartment] = useState<string>("ALL");
  const handleSelect = (student: Student) => {
    setSelectedStudent((prev)=>(prev?.id === student.id? null:student));
  };
  const filtered = STUDENTS.filter((s) => {
    const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase()) || s.department.toLowerCase().includes(query.toLowerCase());

    const matchesDepartment = selectedDepartment === "ALL" || s.department === selectedDepartment;

    return matchesQuery && matchesDepartment;
    // return (
    //   s.name.toLowerCase().includes(query.toLowerCase()) || s.department.toLowerCase().includes(query.toLowerCase())
    // );
  });
  return (
    <ScrollView style={styles.container}>
      <View style={styles.titleBar}>
        <Text style={styles.title}>StudentDirectory</Text>
        <Pressable onPress={() => setShowForm(true)}>
          <Text style={{color:"#FFFFFF",fontWeight:'700'}}>+Add</Text>
        </Pressable>
      </View>
      <View style={styles.tabContainer}>
        {["ALL", "Computer Science", "Software Engineering"].map((dept) => {
          const isActive = selectedDepartment === dept;
          return (
            <TouchableOpacity
              key={dept}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
              onPress={()=>setSelectedDepartment(dept)}
            >
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{ dept}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <SearchBar value={query} onChangeText={setQuery} />
      

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <StudentItem student={item} onPress={handleSelect} isSelected={selectedStudent?.id===item.id} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No Students match &quot;{query}&quot;</Text>
          </View>
        }
      />
      {selectedStudent && <StudentDetail student={selectedStudent}/>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap:8,
  },
  stepContainer: {
    gap: 8,
    marginBottom:8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position:"absolute",
  },

  titleBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor:"#0D1F4E",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  count: {
    fontSize: 12,
    color:"#CCFBF1"
  },
  empty: {
    padding: 40,
    alignItems:"center",
  },
  emptyText: {
    fontSize: 14,
    color:"#94A3B8",
  },

  // new for task
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    gap:8,
  },
  tabButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor:"#CBD5E1",
  },
  tabButtonActive: {
    backgroundColor: "#0D1F4E",
    borderColor:"#0D1F4E"
  },
  tabText: {
    fontSize: 13,
    color: "#64748B",
    fontWeight:"500",
  },
  tabTextActive: {
    color:"#FFFFFF",
  }

});