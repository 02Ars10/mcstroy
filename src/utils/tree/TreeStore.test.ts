import { beforeEach, describe, expect, test } from "@jest/globals";
import { TreeStore, type BaseTreeItem } from "./TreeStore";

type Item = BaseTreeItem;

describe("TreeStore", () => {
  let store: TreeStore<Item>;

  const items: Item[] = [
    { id: 1, parent: null, label: "Айтем 1" },
    { id: "a", parent: 1, label: "Айтем 2" },
    { id: 3, parent: 1, label: "Айтем 3" },
    { id: 4, parent: "a", label: "Айтем 4" },
  ];

  beforeEach(() => {
    store = new TreeStore(items);
  });

  test("getAll returns all items", () => {
    expect(store.getAll()).toHaveLength(4);
  });

  test("getItem returns correct item", () => {
    expect(store.getItem(1)?.label).toBe("Айтем 1");
  });

  test("getItem returns undefined for unknown id", () => {
    expect(store.getItem("xxx")).toBeUndefined();
  });

  test("getChildren returns direct children", () => {
    const children = store.getChildren(1);
    expect(children.map(c => c.id)).toEqual(["a", 3]);
  });

  test("getChildren returns empty array if no children", () => {
    expect(store.getChildren(4)).toEqual([]);
  });

  test("getAllChildren returns all nested children", () => {
    const children = store.getAllChildren(1);
    expect(children.map(c => c.id)).toEqual(["a", 4, 3]);
  });

  test("getAllParents returns chain to root", () => {
    const parents = store.getAllParents(4);
    expect(parents.map(p => p.id)).toEqual([4, "a", 1]);
  });

  test("addItem adds new item", () => {
    store.addItem({ id: 5, parent: 1, label: "new" });

    expect(store.getItem(5)).toBeDefined();
    expect(store.getChildren(1).map(i => i.id)).toContain(5);
  });

  test("addItem throws on duplicate id", () => {
    expect(() =>
      store.addItem({ id: 1, parent: null, label: "dup" })
    ).toThrow();
  });

  test("updateItem updates label", () => {
    store.updateItem({ id: 1, parent: null, label: "updated" });

    expect(store.getItem(1)?.label).toBe("updated");
  });

  test("updateItem changes parent", () => {
    store.updateItem({ id: 4, parent: 1, label: "Айтем 4" });

    expect(store.getChildren(1).map(i => i.id)).toContain(4);
  });

  test("removeItem removes item and its children", () => {
    store.removeItem("a");

    expect(store.getItem("a")).toBeUndefined();
    expect(store.getItem(4)).toBeUndefined();
  });

  test("removeItem does nothing for unknown id", () => {
    store.removeItem("xxx");
    expect(store.getAll()).toHaveLength(4);
  });

  test("constructor throws on duplicate ids", () => {
    expect(() =>
      new TreeStore([
        { id: 1, parent: null, label: "1" },
        { id: 1, parent: null, label: "dup" },
      ])
    ).toThrow();
  });
});