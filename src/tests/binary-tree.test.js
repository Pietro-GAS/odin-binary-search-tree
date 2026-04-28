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

describe("Tree", () => {
    test("Tree exists", () => {
        expect(Tree).toBeDefined();
    });
    test("Tree is a function", () => {
        expect(typeof Tree).toBe("function");
    });
    test("Tree constructor works as expected", () => {
        input = [1, 3, 4, 5, 12, 20, 32];
        let tree = new Tree(input);
        expect(tree.root.data).toBe(5);
        expect(tree.root.left.data).toBe(3);
        expect(tree.root.left.left.data).toBe(1);
        expect(tree.root.left.right.data).toBe(4);
        expect(tree.root.right.data).toBe(20);
        expect(tree.root.right.left.data).toBe(12);
        expect(tree.root.right.right.data).toBe(32);
    });
    test("The Tree.includes method works as expected", () => {
        input = [1, 3, 4, 5, 12, 20, 32];
        let tree = new Tree(input);
        let value1 = 17;
        let value2 = 20;
        expect(tree.includes(value1)).toBe(false);
        expect(tree.includes(value2)).toBe(true);
    });
    test("The tree.insert method works as expected", () => {
        input = [1, 3, 4, 5, 12, 20, 32];
        let tree = new Tree(input);
        let value1 = 5;
        let value2 = 27;
        expect(tree.insert(value1)).toBeUndefined();
        tree.insert(value2);
        expect(tree.includes(value2)).toBe(true);
        input = [1, 4, 7];
        tree = new Tree(input)
        value1 = 5;
        value2 = 3;
        tree.insert(value1);
        tree.insert(value2);
        expect(tree.root.right.left.data).toBe(5);
        expect(tree.root.left.right.data).toBe(3);
    });
    test("The tree.insertRecursive method works as expected", () => {
        input = [1, 3, 4, 5, 12, 20, 32];
        let tree = new Tree(input);
        let value1 = 5;
        let value2 = 27;
        expect(tree.insertRecursive(value1, tree.root)).toBeUndefined();
        tree.insertRecursive(value2, tree.root);
        expect(tree.includes(value2)).toBe(true);
        input = [1, 4, 7];
        tree = new Tree(input)
        value1 = 5;
        value2 = 3;
        tree.insertRecursive(value1, tree.root);
        tree.insertRecursive(value2, tree.root);
        expect(tree.root.right.left.data).toBe(5);
        expect(tree.root.left.right.data).toBe(3);
    });
    test("The tree.deleteItem method works as expected", () => {
        input = [1, 4, 7];
        let tree = new Tree(input);
        let value = 3;
        expect(tree.deleteItem(value)).toBeUndefined();
        tree = new Tree(input);
        value = 1;
        tree.deleteItem(value);
        expect(tree.root.left).toBeNull();
        tree = new Tree(input);
        value = 7;
        tree.deleteItem(value);
        expect(tree.root.right).toBeNull();
        input = [1, 3, 4, 5, 12, 20, 32];
        tree = new Tree(input);
        tree.deleteItem(5);
        expect(tree.root.data).toBe(12);
        expect(tree.root.right.data).toBe(20);
        expect(tree.root.left.data).toBe(3);
    });
    test("The tree.levelOrderForEach method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        expect(() => {tree.levelOrderForEach()}).toThrow();
        expect(() => {tree.levelOrderForEach(5)}).toThrow();
        let results = [];
        tree.levelOrderForEach(value => results.push(value.data));
        expect(results.length).toEqual(input.length);
        expect(results).toEqual([6, 2, 18, 1, 3, 17, 33, 4, 55]);
    });
    test("The tree.levelOrderForEachRecursive method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        expect(() => {tree.levelOrderForEachRecursive()}).toThrow();
        expect(() => {tree.levelOrderForEachRecursive(5)}).toThrow();
        let results = [];
        tree.levelOrderForEachRecursive(value => results.push(value.data));
        expect(results.length).toEqual(input.length);
        expect(results).toEqual([6, 2, 18, 1, 3, 17, 33, 4, 55]);
    });
    test("The tree.inOrderForEachRecursive method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        expect(() => {tree.inOrderForEachRecursive()}).toThrow();
        expect(() => {tree.inOrderForEachRecursive(5)}).toThrow();
        let results = [];
        tree.inOrderForEachRecursive(value => results.push(value.data));
        let sorted = [...results].sort((a, b) => a - b);
        expect(results.length).toEqual(input.length);
        expect(results).toEqual(sorted);
    });
    test("The tree.preOrderForEachRecursive method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        expect(() => {tree.preOrderForEachRecursive()}).toThrow();
        expect(() => {tree.preOrderForEachRecursive(5)}).toThrow();
        let results = [];
        tree.preOrderForEachRecursive(value => results.push(value.data));
        expect(results.length).toEqual(input.length);
        expect(results).toEqual([6, 2, 1, 3, 4, 18, 17, 33, 55]);
    });
    test("The tree.postOrderForEachRecursive method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        expect(() => {tree.postOrderForEachRecursive()}).toThrow();
        expect(() => {tree.postOrderForEachRecursive(5)}).toThrow();
        let results = [];
        tree.postOrderForEachRecursive(value => results.push(value.data));
        expect(results.length).toEqual(input.length);
        expect(results).toEqual([1, 4, 3, 2, 17, 55, 33, 18, 6]);
    });
    test("the tree.height method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        let value = 88;
        expect(tree.height(value)).toBeUndefined();
        expect(tree.height(1)).toBe(0);
        expect(tree.height(4)).toBe(0);
        expect(tree.height(55)).toBe(0);
        expect(tree.height(33)).toBe(1);
        expect(tree.height(2)).toBe(2);
        expect(tree.height(6)).toBe(3);
    });
    test("the tree.depth method works as expected", () => {
        input = [1, 2, 3, 4, 6, 17, 18, 33, 55];
        let tree = new Tree(input);
        let value = 88;
        expect(tree.depth(value)).toBeUndefined();
        expect(tree.depth(1)).toBe(2);
        expect(tree.depth(4)).toBe(3);
        expect(tree.depth(55)).toBe(3);
        expect(tree.depth(33)).toBe(2);
        expect(tree.depth(2)).toBe(1);
        expect(tree.depth(6)).toBe(0);
    });
});
describe("Driver script", () => {
    const array = [30, 20, 50, 70, 60, 10, 40, 90, 80, 0];
    const tree = new Tree(array);
    test("Confirm that the tree is balanced", () => {
        expect(tree.isBalanced()).toBeTruthy();
    });
    test("Print out all elements in level, pre, post, and in order", () => {
        const levelOrder = [];
        tree.levelOrderForEachRecursive((node) => levelOrder.push(node.data));
        const preOrder = [];
        tree.preOrderForEachRecursive((node) => preOrder.push(node.data));
        const postOrder =[];
        tree.postOrderForEachRecursive((node) => postOrder.push(node.data));
        const inOrder = [];
        tree.inOrderForEachRecursive((node) => inOrder.push(node.data));

        expect(levelOrder).toEqual([40, 10, 70, 0, 20, 50, 80, 30, 60, 90]);
        expect(preOrder).toEqual([40, 10, 0, 20, 30, 70, 50, 60, 80, 90]);
        expect(postOrder).toEqual([0, 30, 20, 10, 60, 50, 90, 80, 70, 40]);
        expect(inOrder).toEqual([0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
    });
    test("Unbalance the tree", () => {
        tree.insert(100);
        tree.insert(110);
        tree.insert(120);
        tree.insert(130);
        tree.insert(140);
        tree.insert(150);
        expect(tree.isBalanced()).toBeFalsy();
    });
    test("Rebalance the tree and confirm it is balanced", () => {
        console.log(tree.root);
        expect(tree.isBalanced()).toBeFalsy();
        tree.rebalance();
        expect(tree.isBalanced()).toBeTruthy();
    });
    test("Print out all elements in level, pre, post, and in order", () => {
        const levelOrder = [];
        tree.levelOrderForEachRecursive((node) => levelOrder.push(node.data));
        const preOrder = [];
        tree.preOrderForEachRecursive((node) => preOrder.push(node.data));
        const postOrder =[];
        tree.postOrderForEachRecursive((node) => postOrder.push(node.data));
        const inOrder = [];
        tree.inOrderForEachRecursive((node) => inOrder.push(node.data));

        expect(levelOrder).toEqual([70, 30, 110, 10, 50, 90, 130, 0, 20, 40, 60, 80, 100, 120, 140, 150]);
        expect(preOrder).toEqual([70, 30, 10, 0, 20, 50, 40, 60, 110, 90, 80, 100, 130, 120, 140, 150]);
        expect(postOrder).toEqual([0, 20, 10, 40, 60, 50, 30, 80, 100, 90, 120, 150, 140, 130, 110, 70]);
        expect(inOrder).toEqual([0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]);
    });
});