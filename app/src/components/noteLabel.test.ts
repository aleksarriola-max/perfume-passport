import { expect, it } from "vitest";
import { noteLabel } from "./Notes";
it("labels", () => {
  expect(noteLabel({ note: "bergamot", display: "Calabrian Bergamot" })).toBe("Calabrian bergamot");
  expect(noteLabel({ note: "tobacco", display: "Tobacco Leaf" })).toBe("tobacco leaf");
  expect(noteLabel({ note: "pineapple", display: "Pineapple Accord" })).toBe("pineapple");
  expect(noteLabel({ note: "olibanum", display: "Incense from Oman" })).toBe("incense from Oman");
  expect(noteLabel({ note: "sandalwood", display: "New Caledonian Sandalwood" })).toBe("New Caledonian sandalwood");
  expect(noteLabel({ note: "iris", display: "Pallida Iris concrete" })).toBe("Pallida iris concrete");
  expect(noteLabel({ note: "musk", display: "White Musks" })).toBe("white musks");
});
