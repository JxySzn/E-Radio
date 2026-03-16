import { assertEquals } from "@std/assert";
import { add } from "./main.ts";

Deno.test("add function works", () => {
  assertEquals(add(2, 3), 5);
});
