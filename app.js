var name, age, grade;
name = "Afnan Shaikh";
age = 18;
grade = "intermediate";

function displayDetails() {
    alert("Name: " + name + "\nAge: " + age + "\nGrade: " + grade);
}

var n1, name, age, $grade, _class;

function variablesExample() {
    alert("Legal variables: " + "n1, name, age, $grade, _class");
    alert("Illegal variables: " + "1n, @name, a-ge, #grade, %class");
}

function display() {
    document.write("<h1>Rules for naming JS variables: </h1>\n<p>Variable names can only contain 'alphabets', '$', '_', and 'numbers'.</p>\n<p>Variables must begin with: '$', '_', 'aplhabet'</p><p>Variable names are case sensitive.</p><p>Variable names should not be JS keywords</p>");
}