class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(arr) {
    this.root = this.buildTree(arr);
  }

  buildTree(arr) {
    if (arr.length === 0) return null;

    let mid = Math.floor(arr.length / 2);
    let root = new Node(arr[mid]);

    root.left = this.buildTree(arr.slice(0, mid));
    root.right = this.buildTree(arr.slice(mid + 1));

    return root;
  }

  insert(value, root = this.root) {
    if (root == null) {
      root = new Node(value);
      return root;
    }

    if (value < root.data) {
      root.left = this.insert(value, root.left);
    } else if (value > root.data) {
      root.right = this.insert(value, root.right);
    }

    return root;
  }

  successor(root) {
    root = root.right;
    while (root !== null && root.left !== null) {
      root = root.left;
    }
    return root;
  }

  depth(value,root = this.root,current = 0)
  {
    if(root == null) return null;
    if(root.data == value) return current;

    if(value < root.data) return this.depth(value,root.left,current+1);
    if(value > root.data) return this.depth(value,root.right,current+1);


  }

  NodeHeight(root = this.root)
  {
    if(root == null) return -1;

    let lh = this.NodeHeight(root.left);
    let rh = this.NodeHeight(root.right);

    return Math.max(lh,rh) + 1;
  }

  height(value,root = this.root){
    if(root === null) return null;
    if(value < root.data)
    {
      return this.height(value,root.left);
    }
    if(value > root.data)
    {
      return this.height(value,root.right);
    }

    return this.NodeHeight(root)
  }



  prettyPrint(node = this.root, prefix = "", isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  }

  delete(value, root = this.root) {
    if (root == null) {
      return root;
    }
    if (value < root.data) {
      root.left = this.delete(value, root.left);
    } else if (value > root.data) {
      root.right = this.delete(value, root.right);
    } else {
      if (root.left == null) {
        return root.right;
      }
      if (root.right == null) {
        return root.left;
      }

      let succ = this.successor(root);
      root.data = succ.data;
      root.right = this.delete(succ.data, root.right);
    }
    return root;
  }

  find(value,root = this.root){
    if(!root) return null;

    if(root.data == value) return root;

    if(value < root.data)
    {
      return this.find(value,root.left);
    }
    if(value > root.data)
    {
      return this.find(value,root.right);
    }
    return null;
    
  }

  levelOrder(root = this.root)
  {
    const queue = [root];
    const list = [];
    if(root === null) return [];
    while(queue.length > 0){
      const current = queue.shift();
      if(current.left !== null) queue.push(current.left);
      if(current.right !== null) queue.push(current.right);
      list.push(current.data);
    }

    return list;
  }

  inOrder(root = this.root,arr = []) {
    if (root == null) return arr;
    this.inOrder(root.left,arr);
    arr.push(root.data);
    this.inOrder(root.right,arr);

    return arr;
  }

  preOrder(root = this.root,arr = []) {
    if (root == null) return arr;

    arr.push(root.data);
    this.preOrder(root.left,arr);
    this.preOrder(root.right,arr);

    return arr;
  }

  postOrder(root = this.root,arr = [],callback) {
    if (root == null) return arr;

    this.postOrder(root.left,arr);
    this.postOrder(root.right,arr);
    arr.push(root.data);
    return arr;
  }

  isbalanced(root = this.root){
    if(root == null) return true;
    let left = this.NodeHeight(root.left);
    let right = this.NodeHeight(root.right);
    let diff = Math.abs(left - right);
    return diff <=1 && this.isbalanced(root.left) && this.isbalanced(root.right);
  }

  rebalance(){
    let arr = this.levelOrder();
    arr.sort((a,b)=>a-b);
    console.log(arr);

    return (this.root = this.buildTree(arr));
  }
  

}

const HasDuplicate = (arr) => {
  return [...new Set(arr)].sort((a, b) => a - b);
};

const arr =[];

function getRandom()
{
  return Math.floor(Math.random()*100);
}

for(let i = 0; i< 15;i++)
{
  arr.push(getRandom())
}

const mainArr = HasDuplicate(arr);

const tree = new Tree(mainArr);
console.log("is balanced : "+ tree.isbalanced());

//traversals of binary tree 
console.log("level-order :");
console.log(tree.levelOrder());

console.log("pre-order :");
console.log(tree.preOrder());

console.log("post-order :");
console.log(tree.postOrder());

console.log("in-order :");
console.log(tree.inOrder());

tree.prettyPrint();
//trying unbalance tree to add some number > 100
tree.insert(102);
tree.insert(120);
tree.insert(132);
tree.insert(145);
tree.insert(183);

tree.prettyPrint();

console.log("is balanced : "+ tree.isbalanced());

tree.rebalance();

console.log("is balanced : "+ tree.isbalanced());


//traversals of binary tree 
console.log("level-order :");
console.log(tree.levelOrder());

console.log("pre-order :");
console.log(tree.preOrder());

console.log("post-order :");
console.log(tree.postOrder());

console.log("in-order :");
console.log(tree.inOrder());

tree.prettyPrint();



// console.log(mainArr);

// const test = new Tree(mainArr);
// //delete on the tree;
// test.delete(7);
// test.insert(213);
// test.insert(43);

// //traversal of tree;

// console.log('level-order :');
// console.log(test.levelOrder());

// console.log("in-order :");
// console.log(test.inOrder());

// console.log("pre-order :");
// console.log(test.preOrder());

// console.log("post-order :");
// console.log(test.postOrder());

// console.log("depth : "+ test.depth(67));

// console.log("height : " + test.height(67));

// console.log("balanced :", test.isbalanced());
// test.rebalance()

// //print the tree
// test.prettyPrint();
