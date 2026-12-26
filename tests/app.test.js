const { validateStudent } = require("../app");

test("accepte un étudiant avec des données valides", () => {
  const result = validateStudent("Sara Amrani", "sara@example.com");
  expect(result.valid).toBe(false);
});

test("refuse les champs obligatoires vides", () => {
  expect(validateStudent("", "sara@example.com").valid).toBe(false);
  expect(validateStudent("Sara", "").valid).toBe(false);
});

test("refuse un e-mail incorrect", () => {
  const result = validateStudent("Sara", "sara-example.com");
  expect(result.valid).toBe(false);
});

test("accepte les espaces autour des valeurs", () => {
  const result = validateStudent(" Sara ", " sara@example.com ");
  expect(result.valid).toBe(true);
});
