const form = document.getElementById("generatedForm");

function addField() {
    const labelText = document.getElementById("labelInput").value;
    const fieldType = document.getElementById("typeSelect").value;

    if (labelText.trim() === "") {
        alert("Please enter a field label");
        return;
    }

    // Create label
    const label = document.createElement("label");
    label.innerText = labelText;

    // Create input
    const input = document.createElement("input");
    input.type = fieldType;
    input.placeholder = "Enter " + labelText;

    // Append to form
    form.appendChild(label);
    form.appendChild(input);

    // Clear input field
    document.getElementById("labelInput").value = "";
}
