let patients = [
  { id: 1, name: "Ramesh Kumar", age: 45, disease: "Diabetes" },
  { id: 2, name: "Sita Sharma", age: 29, disease: "Fracture" },
  { id: 3, name: "Arjun Nair", age: 65, disease: "Hypertension" },
  { id: 4, name: "Priya Menon", age: 12, disease: "Fever" },
];
 
for (let i = 0; i < patients.length; i++) {
  console.log(patients[i].id, patients[i].name, patients[i].age, patients[i].disease);
}
