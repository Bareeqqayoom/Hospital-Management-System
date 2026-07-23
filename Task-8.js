let patients = [
  { id: 1, name: "Ramesh Kumar", age: 45, disease: "Diabetes" },
  { id: 2, name: "Sita Sharma", age: 29, disease: "Fracture" },
  { id: 3, name: "Arjun Nair", age: 65, disease: "Hypertension" },
  { id: 4, name: "Priya Menon", age: 12, disease: "Fever" },
];

// add a new patient using push()
patients.push({ id: 5, name: "Kavya Iyer", age: 72, disease: "Arthritis" });

// loop through the array to find the patient with the highest age
let oldest = patients[0];
for (let i = 1; i < patients.length; i++) {
  if (patients[i].age > oldest.age) {
    oldest = patients[i];
  }
}

console.log("Oldest Patient:", oldest.name, oldest.age);
