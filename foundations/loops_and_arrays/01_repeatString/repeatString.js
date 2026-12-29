const repeatString = function(str, reps) {
    let newStr ="";
    if(reps >= 0) {
        for (let i = 0; i < reps; i++) {
            newStr += str;
        }
    } else {
        newStr = "ERROR"
    }
    return newStr;
};

// Do not edit below this line
module.exports = repeatString;
