/**
 * KrishiPashu — localStorage Database Layer
 * Acts as the backend data store for all animal and record data.
 */

export const DB = {
  // ─── Animals ──────────────────────────────────────────────
  getAnimals: () => JSON.parse(localStorage.getItem("kp_animals") || "[]"),
  saveAnimals: (animals) => localStorage.setItem("kp_animals", JSON.stringify(animals)),

  addAnimal: (animal) => {
    const animals = DB.getAnimals();
    animals.push(animal);
    DB.saveAnimals(animals);
    return animals;
  },

  deleteAnimal: (id) => {
    const animals = DB.getAnimals().filter((a) => a.id !== id);
    DB.saveAnimals(animals);
    localStorage.removeItem(`kp_rec_${id}`);
    return animals;
  },

  // ─── Records ──────────────────────────────────────────────
  getRecords: (animalId) =>
    JSON.parse(localStorage.getItem(`kp_rec_${animalId}`) || "[]"),

  saveRecords: (animalId, records) =>
    localStorage.setItem(`kp_rec_${animalId}`, JSON.stringify(records)),

  addRecord: (animalId, record) => {
    const records = DB.getRecords(animalId);
    records.push(record);
    DB.saveRecords(animalId, records);
    return records;
  },

  deleteRecord: (animalId, index) => {
    const records = DB.getRecords(animalId);
    records.splice(index, 1);
    DB.saveRecords(animalId, records);
    return records;
  },

  // ─── Seed Demo Data ────────────────────────────────────────
  seedIfEmpty: () => {
    if (DB.getAnimals().length > 0) return;

    const animals = [
      { id: "KP001", name: "Lakshmi", type: "Cow", breed: "Gir", age: 4, weight: 420, tag: "Red" },
      { id: "KP002", name: "Durga", type: "Buffalo", breed: "Murrah", age: 5, weight: 580, tag: "Blue" },
      { id: "KP003", name: "Ganga", type: "Cow", breed: "Sahiwal", age: 3, weight: 380, tag: "Yellow" },
    ];
    DB.saveAnimals(animals);

    const genRecs = (baseF, baseM, sickDays) =>
      Array.from({ length: 28 }, (_, i) => {
        const sick = sickDays.includes(i);
        const d = new Date();
        d.setDate(d.getDate() - (28 - i));
        return {
          date: d.toISOString().split("T")[0],
          feed: +Math.max(2, baseF + (sick ? -baseF * 0.3 : 0) + (Math.random() - 0.5) * 1.2).toFixed(1),
          milk: +Math.max(1, baseM + (sick ? -baseM * 0.4 : 0) + (Math.random() - 0.5) * 1.5).toFixed(1),
          activity: +Math.max(1, Math.min(10, 6 + (sick ? -2.8 : 0) + (Math.random() - 0.5) * 1.2)).toFixed(1),
          notes: sick ? "Animal appeared lethargic" : "",
        };
      });

    DB.saveRecords("KP001", genRecs(12, 9, [18, 19, 20]));
    DB.saveRecords("KP002", genRecs(15, 11, [10, 11]));
    DB.saveRecords("KP003", genRecs(11, 7.5, []));
  },
};
