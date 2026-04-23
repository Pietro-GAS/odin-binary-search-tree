import { Node, Tree, removeDuplicates as remove } from "../scripts/binary-tree.js";

let input;

describe("removeDuplicates", () => {
    test("removeDuplicates exists", () => {
        expect(remove).toBeDefined();
    });

    test("removeDuplicates is a function", () => {
        expect(typeof remove).toBe("function");
    });

    test("removeDuplicates returns something", () => {
        input = [1, 2, 3];
        expect(remove(input)).toBeDefined();
    });

    test("removeDuplicates remove duplicate values", () => {
        let input1 = [1, 2, 3, 3, 3, 4, 5, 5, 6]
        expect(remove(input1)).toEqual([1, 2, 3, 4, 5, 6]);
        let input2 = [5, 5, 5, 5, 5, 5];
        expect(remove(input2)).toEqual([5]);
        let input3 = [1, 2, 3];
        expect(remove(input3)).toEqual([1, 2, 3]);
    })
});

describe("Node", () => {
    test("Node exists", () => {
        expect(Node).toBeDefined();
    });
    test("Node is a function", () => {
        expect(typeof Node).toBe("function");
    });
    test("Node constructor works as expected", () => {
        let input = "my input";
        let node = new Node(input);
        expect(node.data).toEqual(input);
        expect(node.left).toBe(null);
        expect(node.right).toBe(null);
    });
});