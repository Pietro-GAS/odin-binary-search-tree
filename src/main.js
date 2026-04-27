import { Tree } from "./scripts/binary-tree.js"

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

const array = [1, 5, 2, 2, 17, 6, 5, 2, 55, 33, 4];
const tree = new Tree(array);
console.log(`tree representation:\n`);
prettyPrint(tree.root);
console.log(`tree includes 17: ${tree.includes(17)}`);
console.log(`tree includes 87: ${tree.includes(87)}\n`);

tree.insert(18, tree.root);
tree.insertRecursive(3, tree.root);
console.log(`tree representation:\n`);
prettyPrint(tree.root);

tree.deleteItem(5);
console.log(`tree representation:\n`);
prettyPrint(tree.root);

const logData = (input) => console.log(input.data);
console.log("level order iterative:");
tree.levelOrderForEach(logData);
console.log("level order recursive:")
tree.levelOrderForEachRecursive(logData);
console.log("inorder recursive:")
//tree.inOrderForEach(logData);