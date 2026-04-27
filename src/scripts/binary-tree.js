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