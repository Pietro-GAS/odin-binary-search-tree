export class Node {
    constructor (data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    constructor(array) {
        this.root = this.#buildTree(array);
        this.nodes = [];
    }

    #buildTree(array) {
        let sortedArray = array.sort((a, b) => a - b);
        let cleanArray = removeDuplicates(sortedArray);
        return buildTreeRecursive(cleanArray, 0, cleanArray.length - 1);
    }

    includes(value) {
        return search(this.root, value);        
    }

    insert(value) {
        if (this.includes(value)) {
            return;
        }
        let current = this.root;
        while (current) {
            if (value < current.data && current.left) {
                current = current.left;
            } else if (value > current.data && current.right) {
                current = current.right;
            } else break;
        }
        let newNode = new Node(value);
        if (value < current.data) {
            current.left = newNode;
        } else {
            current.right = newNode;
        }
    }

    insertRecursive(value, root) {
        if (this.includes(value)) {
            return;
        }
        if (root === null) {
            return new Node(value);
        }
        if (value < root.data) {
            root.left = this.insertRecursive(value, root.left);
        } else if (value > root.data) {
            root.right = this.insertRecursive(value, root.right);
        }
        return root;
    }

    deleteItem(value) {
        if(!this.includes(value)) {
            return;
        }
        removeNode(this.root, value);
    }
}

export function removeDuplicates(array) {
    let prev = "";
    const output = [];
    for (let i = 0; i < array.length; i++) {
        if (prev === array[i]) {
            prev = array[i];
            continue
        } else {
            prev = array[i];
            output.push(array[i]);
        }
    }
    return output;
}

function buildTreeRecursive (array, start, end) {
    if (start > end) return null;

    let mid = start + Math.floor((end- start) / 2);
    let root = new Node(array[mid]);

    root.left = buildTreeRecursive(array, start, mid - 1);
    root.right = buildTreeRecursive(array, mid + 1, end);

    return root;
}

function search (node, value) {
    if (node.data === value) {
        return true;
    } else if (value < node.data) {
        let current = node.left;
        if (current) {
            return search(current, value);
        } else {
            return false;
        }
    } else {
        let current = node.right;
        if (current) {
            return search(current, value);
        } else {
            return false;
        }
    }
}

function removeNode(root, value) {
    if (root === null) {
        return root;
    }
    if (value < root.data) {
        root.left = removeNode(root.left, value);
    } else if (value > root.data) {
        root.right = removeNode(root.right, value);
    } else {
        //Node with 0 or 1 child
        if (root.left === null) {
            return root.right;
        }
        if (root.right === null) {
            return root.left;
        }
        //Node with 2 children
        // find the node with the smallest value in the right subtree
        const successor = findSuccessor(root);
        // substitute root with the successor node
        root.data = successor.data;
        // remove the successor node
        root.right = removeNode(root.right, successor.data)
    }
    return root;
}


function findSuccessor(node) {
    let current = node.right;
    while (current && current.left) {
        current = current.left;
    }
    return current;
}