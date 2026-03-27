// 1)
// let a = ["red", "green", "blue"];
// console.log(a.length);

// 2)
// let a = ["red", "green", "blue"];
// console.log(a[0]);

// 3)
// let a = ["red", "green", "blue"];
// console.log(a[a.length - 1]);

// 4)
// let a = ["red", "green", "blue"];
// a.push("yellow");
// console.log(a.join(", "));

// 5)
// let a = ["red", "green", "blue"];
// let x = a.pop();
// console.log(x);
// console.log(a.join(", "));

// 6)
// let a = ["red", "green", "blue"];
// a.unshift("black");
// console.log(a.join(", "));

// 7)
// let a = ["red", "green", "blue"];
// let x = a.shift();
// console.log(x);
// console.log(a.join(", "));

// 8)
// let a = ["red", "green", "blue"];
// console.log(a.includes("green"));

// 9)
// let a = ["red", "green", "blue"];
// console.log(a.indexOf("purple"));

// 10)
// let a = ["red", "green", "blue"];
// let part = a.slice(0, 2);
//console.log(part.join(", "));
// console.log(a.join(", "));

const menu = "Choose a action!: \n1: View List \n2: Add Item \n3: Remove Item \n4: Exit";
let grocerylist = ["RC Cola", "Pepsi", "And Coke"];
let choice = prompt(menu)
if (choice === null) {
    alert("No action selected.")
} else {}
    const c = choice.trim();
    switch (c) {
        case "1":
            alert(grocerylist)
            break;
        case "2":
                const item = prompt("Enter item to add.")
                grocerylist.push(item);
                alert(grocerylist);
                break;
        case "3":
                let removeChoice = prompt("1: Remove last \n2: Remove first \n3: Remove by name")
                if (removeChoice == "1") {
                    grocerylist.pop()
                    alert(grocerylist)
                } else if (removeChoice == 2) {
                    grocerylist.shift()
                    alert(grocerylist);
                }else if (removeChoice == 3) {
                let remove = prompt("what would you like to remove?");
                let idx = grocerylist.indexOf(remove);
                grocerylist.splice(idx,1);
        } else {
        alert ("remove canceled");
    }
    break;
default: 
         break;
 }

