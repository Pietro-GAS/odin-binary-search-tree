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

const tree1 = new Tree([1, 2, 3, 4, 6, 17, 18, 33, 55])
const logData = (input) => console.log(input.data);
console.log(`tree1 representation:\n`);
prettyPrint(tree1.root);
console.log("level order iterative:");
tree1.levelOrderForEach(logData);
console.log("level order recursive:")
tree1.levelOrderForEachRecursive(logData);
console.log("inorder recursive:")
tree1.inOrderForEachRecursive(logData);
console.log("preorder recursive:");
tree1.preOrderForEachRecursive(logData);
console.log("postorder recursive:");
tree1.postOrderForEachRecursive(logData);
console.log("height:");
console.log(tree1.height(6));