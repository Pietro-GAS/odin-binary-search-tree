export class Node {
    constructor (data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    }

    buildTree(array) {
        //placeholder
        let sortedArray = array.sort();
        return array[0];
    }
}

function removeDuplicates(array) {
    let prev = "";
    const output = [];
    for (let i = 0; i < array.length; i++) {
        if (prev === array[i]) {
            continue
        } else {
            output.push(array[i]);
        }
    }
    return output
}