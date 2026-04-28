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

    levelOrderForEach(callback) {
        if(!callback || typeof callback !== "function") {
            throw new Error("You must provide a callback function as argument.");
        }        
        if (!this.root) {
            return;
        }
        //to keep track of nodes to traverse
        let queue = [];
        queue.push(this.root);

        while(queue.length > 0) {
            let queueLength = queue.length;
            for (let i = 0; i < queueLength; i++) {
                //remove the first node from the queue
                let node = queue.shift();
                //execute callback on the node
                callback(node);
                if (node.left !== null) {
                    //enqueue the left child
                    queue.push(node.left);
                }
                if(node.right !== null) {
                    //enqueue the right child
                    queue.push(node.right);
                }
            }
        }
    }

    levelOrderForEachRecursive(callback) {
        if (!callback || typeof callback !== "function") {
            throw new Error("You must provide a callback function as argument.");
        }
        let output = [];
        levelOrderRecursive(this.root, 0, output);

        for (const level of output) {
            for (const node of level) {
                callback(node);
            }
        }
    }

    inOrderForEachRecursive(callback) {
        if (!callback || typeof callback !== "function") {
            throw new Error("You must provide a callback function as argument.");
        }
        inOrderRecursive(this.root, callback);
    }

    preOrderForEachRecursive(callback) {
        if (!callback || typeof callback !== "function") {
            throw new Error("You must provide a callback function as argument.");
        }
        preOrderRecursive(this.root, callback);
    }

    postOrderForEachRecursive(callback) {
        if (!callback || typeof callback !== "function") {
            throw new Error("You must provide a callback function as argument.");
        }
        postOrderRecursive(this.root, callback);
    }

    height(value) {
        if (!this.includes(value)) return;
        const node = this.#getNode(this.root, value);

        return this.#getHeight(node);
    }

    depth(value) {
        if (!this.includes(value)) return;

        return this.#getDepth(this.root, value);
    }

    isBalanced() {
        const results = []
        const check = (node) => results.push(this.#checkBalance(node));
        this.levelOrderForEachRecursive(check);
        const isTrue = (value) => value === true;

        return results.every(isTrue);
    }

    rebalance() {
        if (this.isBalanced()) return;
        const array = [];
        this.inOrderForEachRecursive((node) => array.push(node.data));
        this.root = this.#buildTree(array);
    }

    #getNode(root, value) {
        if (root === null) return;
        if (value === root.data) return root;
        else if (value < root.data) return this.#getNode(root.left, value);
        else if (value > root.data) return this.#getNode(root.right, value);
    }

    #getHeight(node) {
        if (node === null) return -1;
        //console.log(node.data);
        const left = this.#getHeight(node.left);
        const right = this.#getHeight(node.right);

        return Math.max(left, right) + 1;
    }

    #getDepth(root, value) {
        if (root === null) return;
        if (value < root.data) {
            const result = this.#getDepth(root.left, value);
            return result + 1;
        } else if (value > root.data) {
            const result = this.#getDepth(root.right, value);
            return result + 1;
        } else return 0;
    }

    #checkBalance(node) {
        if (node === null) return;
        let left, right;
        if (node.left) {
            left = this.height(node.left.data);
        } else left = 0;
        if (node.right) {
            right = this.height(node.right.data);
        } else right = 0;

        return Math.abs(left - right) <= 1;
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

function buildTreeRecursive(array, start, end) {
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

function levelOrderRecursive(node, level, output) {
    if (node === null) return;
    //add a new level if needed
    if (output.length <= level) output.push([]);
    //add current node to the correct level
    output[level].push(node);
    //recur on the left subtree
    levelOrderRecursive(node.left, level + 1, output);
    //recur on the right subtree
    levelOrderRecursive(node.right, level + 1, output);
}

function inOrderRecursive(node, callback) {
    if (node === null) return;
    //recur on the left subtree first
    inOrderRecursive(node.left, callback);
    //execute callback on the current node
    callback(node);
    //recur on the right subtree last
    inOrderRecursive(node.right, callback);
}

function preOrderRecursive(node, callback) {
    if (node === null) return;
    //execute callback on the current node first
    callback(node);
    //recur on the left subtree
    preOrderRecursive(node.left, callback);
    //recur on the right subtree
    preOrderRecursive(node.right, callback);
}

function postOrderRecursive(node, callback) {
    if (node === null) return;
    //recur on the left subtree
    postOrderRecursive(node.left, callback);
    //recur on the right subtree
    postOrderRecursive(node.right, callback);
    //execute callback on the current node last
    callback(node);
}