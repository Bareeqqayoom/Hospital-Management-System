let patients = [
  { id: 1, name: "Ramesh Kumar", age: 45, disease: "Diabetes" },
  { id: 2, name: "Sita Sharma", age: 29, disease: "Fracture" },
  { id: 3, name: "Arjun Nair", age: 65, disease: "Hypertension" },
  { id: 4, name: "Priya Menon", age: 12, disease: "Fever" },
];
let removed = patients.pop();
console.log("Removed:", removed.name);
 
patients.sort((a, b) => a.age - b.age);
patients.forEach((p) => console.log(p.name, p.age));
