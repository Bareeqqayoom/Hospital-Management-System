function checkPatientCategory(name, age) {
  if (age < 18) {
    return name + " is a Minor.";
  }
  return name + " is an Adult.";
}
 
console.log(checkPatientCategory("Priya Menon", 12));
console.log(checkPatientCategory("Ramesh Kumar", 45));
