module.exports = {
    add: function(a, b){
        if (typeof a !== "number" || typeof b !== "number") {
             throw new Error("Inputs must be numbers");
        }
        return a + b;
    },
    sub: function(a, b){
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("Inputs must be numbers");
        }
        return a - b;
    },
    mul: function(a, b){
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("Inputs must be numbers");
        }
        return a * b;
    },
    div: function(a, b){
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("Inputs must be numbers");
        }
        if (b == 0){
            throw new Error("Can't divide by zero")
        }
        return a / b;
    }
}