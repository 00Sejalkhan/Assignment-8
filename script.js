// 1
let studentsNames = []
let studentsNamesObject = new Array();



// 2
// 3. Strings Array 
let stringsArray = ["Ali", "Sara", "Ahmed"];

// 4. Numbers Array 
let numbersArray = [10, 20, 30, 40];

// 5. Boolean Array 
let booleanArray = [true, false, true, false];

// 6. Mixed Array 
let mixedArray = ["Zain", 25, true, "Karachi", 99.9];


// 3
let qualifications =["SSC", "HSC", "BCS", "BS", "BCOM","MS","M","Phil","phd"];
document.write("<h2>qualification:</h2>");
document.write("1) " + qualifications[0] + "<br>");
document.write("2) " + qualifications[1] + "<br>");
document.write("3) " + qualifications[2] + "<br>");
document.write("4) " + qualifications[3] + "<br>");
document.write("5) " + qualifications[4] + "<br>");
document.write("6) " + qualifications[5] + "<br>");
document.write("7) " + qualifications[6] + "<br>");
document.write("8) " + qualifications[7] + "<br>");

for (let i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

// 4

let studentNames = ["Michael", "John", "Tony"];
let studentScores = [320, 230, 480];
let totalMarks = 500;

let per0 = (studentScores[0] / totalMarks) * 100;
let per1 = (studentScores[1] / totalMarks) * 100;
let per2 = (studentScores[2] / totalMarks) * 100;

document.write("Score of " + studentNames[0] + " is " + studentScores[0] + ". Percentage: " + per0 + "%<br>");
document.write("Score of " + studentNames[1] + " is " + studentScores[1] + ". Percentage: " + per1 + "%<br>");
document.write("Score of " + studentNames[2] + " is " + studentScores[2] + ". Percentage: " + per2 + "%<br>");


// 5
let colors = ["Red", "Green", "Blue"];
document.write("<h3>Initial Array:</h3> [" + colors.join(", ") + "]<hr>");

let colorToStart = prompt("a. Pehla Rang batayein jo shuru (beginning) me add karna ho:");
colors.unshift(colorToStart); 
document.write("<b>a. After adding to beginning:</b> [" + colors.join(", ") + "]<br><br>");


let colorToEnd = prompt("b. Dusra Rang batayein jo aakhir (end) me add karna ho:");
colors.push(colorToEnd); 
document.write("<b>b. After adding to end:</b> [" + colors.join(", ") + "]<br><br>");


colors.unshift("Yellow", "Purple"); 
document.write("<b>c. After adding 'Yellow' & 'Purple' at start:</b> [" + colors.join(", ") + "]<br><br>");


colors.shift(); 
document.write("<b>d. After deleting first color:</b> [" + colors.join(", ") + "]<br><br>");

colors.pop(); 
document.write("<b>e. After deleting last color:</b> [" + colors.join(", ") + "]<br><br>");

let indexToAdd = prompt("f. Kis index number par naya color rakhna chahte hain? (e.g. 0, 1, 2):");
let newColorName = prompt("f. Us color ka naam kya hai?");

colors.splice(indexToAdd, 0, newColorName); 
document.write("<b>f. After adding '" + newColorName + "' at index " + indexToAdd + ":</b> [" + colors.join(", ") + "]<br><br>");


let indexToDelete = prompt("g. Kis index number se color(s) delete karne hain?");
let howManyDelete = prompt("g. Kitne colors delete karne hain? (e.g. 1, 2, 3):");

// splice
colors.splice(indexToDelete, howManyDelete);
document.write("<b>g. After deleting " + howManyDelete + " color(s) from index " + indexToDelete + ":</b> [" + colors.join(", ") + "]<br><br>");





// 6
let studentsScores = [320, 230, 480, 120];
document.write("Scores of Students : " + studentsScores + "</br>");
studentsScores.sort(function(a,b) {
    return a-b;
});
document.write("Ordered Scores of Students : " + studentsScores + "</br>");



// 7

let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("<h3>Cities list:</h3>" + cities.join(",") + "<br><br>");
let selectedCities = cities.slice(2, 4); 
document.write("<h3>Selected cities list:</h3>" + selectedCities.join(","));



// 8

 var arr = ["This ", " is ", " my ", " cat"];
 document.write("<h3>Array:</h3>" + arr + "<br><br>");
 var singleString = arr.join("");
 document.write("<h3>String:</h3>" + singleString);



// 9

let colors = ["Red", "Green", "Blue"];
document.write("<h3>Initial Array:</h3> [" + colors.join(", ") + "]<hr>");
let colorToStart = prompt("a. Pehla Rang batayein jo shuru (beginning) me add karna ho:");
colors.unshift(colorToStart); // unshift shuru me add karta hai
document.write("<b>a. After adding to beginning:</b> [" + colors.join(", ") + "]<br><br>");


let colorToEnd = prompt("b. Dusra Rang batayein jo aakhir (end) me add karna ho:");
colors.push(colorToEnd); // push aakhir me add karta hai
document.write("<b>b. After adding to end:</b> [" + colors.join(", ") + "]<br><br>");

colors.unshift("Yellow", "Purple"); // Aik sath do rang shuru me daal diye
document.write("<b>c. After adding 'Yellow' & 'Purple' at start:</b> [" + colors.join(", ") + "]<br><br>");


colors.shift(); // shift pehla element urata hai
document.write("<b>d. After deleting first color:</b> [" + colors.join(", ") + "]<br><br>");


colors.pop(); // pop aakhri element urata hai
document.write("<b>e. After deleting last color:</b> [" + colors.join(", ") + "]<br><br>");


let indexToAdd = prompt("f. Kis index number par naya color rakhna chahte hain? (e.g. 0, 1, 2):");
let newColorName = prompt("f. Us color ka name ky hai");
// splice
colors.splice(indexToAdd, 0, newColorName); 
document.write("<b>f. After adding '" + newColorName + "' at index " + indexToAdd + ":</b> [" + colors.join(", ") + "]<br><br>");


let indexToDelete = prompt("g. Kis index number se color(s) delete karne hain?");
let howManyDelete = prompt("g. Kitne colors delete karne hain? (e.g. 1, 2, 3):");


colors.splice(indexToDelete, howManyDelete);
document.write("<b>g. After deleting " + howManyDelete + " color(s) from index " + indexToDelete + ":</b> [" + colors.join(", ") + "]<br><br>");




// 10
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<label for='phone-select'>Choose a manufacturer: </label>");
document.write("<select id='phone-select'>");
for (var i = 0; i < phones.length; i++) {
    document.write("<option value='" + phones[i] + "'>" + phones[i] + "</option>");
}

document.write("</select>");




