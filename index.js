import Writer from "./writer.js";

const writers = [
  new Writer("Малинкович Григорий", 1988, true, true),
  new Writer("Малинк Андрей", 1970, false, false)
];

writers.forEach(w => w.show());
