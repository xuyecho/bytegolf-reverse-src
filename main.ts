import fs from"fs";
let[a]=fs.readdirSync("/input"),b=(""+fs.readFileSync("/input/"+a)).split("\n");
b.at(-1)||b.pop();
fs.writeFileSync("/output/"+a.slice(0,-2)+"out",b.map(d=>[...d].reverse().join``+"\n").join``);
