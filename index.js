// a) Scoping: let vs var
if (true) {
  let x = 10;   // block scoped
  var y = 20;   // function / global scoped
}

console.log(y);  // 20
// console.log(x);  // ERROR: x is not defined

// Explanation:
// 'let x' exists ONLY inside the block { } → cannot be accessed outside.
// 'var y' is NOT block-scoped → it becomes available outside the if-block.


// b) Optional chaining usage
const profile = {
  user: {
    details: {
      email: "test@mail.com"
    }
  }
};

console.log(profile?.user?.details?.email);   // "test@mail.com"
console.log(profile?.user?.details?.phone);   // undefined (NO ERROR)


// c) Example where optional chaining prevents runtime error
const data = {
  student: {
    name: "John"
    // address missing
  }
};

// Without optional chaining → ERROR:
// console.log(data.student.address.city);  // ❌ Cannot read property 'city'

// With optional chaining → SAFE:
console.log(data?.student?.address?.city);  // undefined (NO ERROR)
