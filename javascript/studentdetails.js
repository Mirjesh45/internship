function studentDetails(name, regNo, dept, college, address, callback) {
    callback(name, regNo, dept, college, address);
}

function display(name, regNo, dept, college, address) {
    console.log("Name:", name);
    console.log("Reg No:", regNo);
    console.log("Department:", dept);
    console.log("College:", college);
    console.log("Address:", address);
}
