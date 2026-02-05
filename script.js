function modifyText() {
    const input = document.getElementById("inputText").value;
    const style = document.getElementById("styleChoice").value;
    let output = "";

    if (style === "professional") {
        output = "Please note the following:\n\n" + 
                 input.charAt(0).toUpperCase() + input.slice(1) + 
                 ". Thank you for your attention.";
    } else {
        output = input;
    }

    document.getElementById("outputText").value = output;
}
