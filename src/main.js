import { Tree } from "./scripts/binary-tree.js"

const array = [1, 5, 3, 2, 2, 17, 6, 5, 2, 55, 33, 4]
const tree = new Tree(array);
console.log(`tree root data: ${tree.root.data}`);
console.log(`tree root left: ${tree.root.left}`);
console.log(`tree root right: ${tree.root.right}\n`);