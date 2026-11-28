(() => {
    const form = document.querySelector("#alu-form");
    const fieldA = form.elements.operandA;
    const fieldB = form.elements.operandB;
    const operation = form.elements.operation;
    const output = document.querySelector("#alu-output");
    const error = document.querySelector("#alu-error");

    function update() {
        const shift = operation.value === "sll";
        document.querySelector("#operand-b-label").textContent = shift ? "Shift count (0–15)" : "Operand B (0–65535)";
        fieldB.max = shift ? 15 : 65535;
        const invalid = [fieldA, fieldB].find(field => !field.validity.valid);
        for (const field of [fieldA, fieldB]) field.setAttribute("aria-invalid", String(!field.validity.valid));
        if (invalid) {
            error.textContent = "Enter a whole number from 0 to " + invalid.max + " for " + (invalid === fieldA ? "operand A." : shift ? "the shift count." : "operand B.");
            output.hidden = true;
            return;
        }
        error.textContent = "";
        const a = fieldA.valueAsNumber;
        const b = fieldB.valueAsNumber;
        const operations = { add: () => a + b, sub: () => a - b, xor: () => a ^ b, sll: () => a << b };
        // Mask the result to model the 16 physical output bits of the ALU.
        const word = operations[operation.value]() & 0xffff;
        output.hidden = false;
        document.querySelector("#alu-hex").textContent = "0x" + word.toString(16).toUpperCase().padStart(4, "0");
        document.querySelector("#alu-dec").textContent = word;
        document.querySelector("#alu-bits").textContent = word.toString(2).padStart(16, "0").match(/.{4}/g).join(" ");
    }
    form.addEventListener("input", update);
    form.addEventListener("submit", event => event.preventDefault());
    update();
})();
