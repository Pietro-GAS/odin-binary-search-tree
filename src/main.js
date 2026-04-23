import { Node, Tree } from "./scripts/binary-tree.js"

const node = new Node(["a", "b", "c", 1, 2, 3]);
console.log(`node data: ${node.data}\n`);

const array = [1, 5, 3, 2, 17, 6, 5, 55, 33, 4]
const tree = new Tree(array);
console.log(`tree root: ${tree.root}\n`);