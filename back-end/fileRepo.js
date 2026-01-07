const fs =require("fs");
const path =require("path");

function readData (filePath) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "[]");
    }
    return JSON.parse(fs.readFileSync(filePath));
}


function writeData (filePath,data){
    fs.writeFileSync(filePath,JSON.stringify(data,null,2));
}

module.exports={readData,writeData};