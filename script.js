 
        // Datos de las opciones (filtrados para solo PHP y JavaScript)
        const optionsData = [
            {
                id: 'bucle-php',
                name: 'Bucle en PHP',
                category: 'Bucle',
                language: 'PHP',
                icon: 'fas fa-redo-alt',
                code: `<?php
    echo "<h2>Bucle For en PHP:</h2>";
    for ($i = 1; $i <= 5; $i++) {
        echo "Iteración $i <br>";
    }

    echo "<h2>Bucle While en PHP:</h2>";
    $j = 1;
    while ($j <= 3) {
        echo "Bucle While Iteración $j <br>";
        $j++;
    }
?>`,
                output: `<h2>Bucle For en PHP:</h2>
Iteración 1 <br>
Iteración 2 <br>
Iteración 3 <br>
Iteración 4 <br>
Iteración 5 <br>

<h2>Bucle While en PHP:</h2>
Bucle While Iteración 1 <br>
Bucle While Iteración 2 <br>
Bucle While Iteración 3` // HTML-like output
            },
            {
                id: 'bucle-js',
                name: 'Bucle en JavaScript',
                category: 'Bucle',
                language: 'JavaScript',
                icon: 'fas fa-redo-alt',
                code: `// Bucle For en JavaScript
let jsOutput = "<h2>Bucle For en JavaScript:</h2>";
for (let i = 1; i <= 5; i++) {
    jsOutput += "Iteración " + i + "<br>";
}

// Bucle While en JavaScript
jsOutput += "\\n<h2>Bucle While en JavaScript:</h2>";
let j = 1;
while (j <= 3) {
    jsOutput += "Bucle While Iteración " + j + "<br>";
    j++;
}
document.write(jsOutput); // For new window display`,
                output: `<h2>Bucle For en JavaScript:</h2>
Iteración 1<br>
Iteración 2<br>
Iteración 3<br>
Iteración 4<br>
Iteración 5<br>

<h2>Bucle While en JavaScript:</h2>
Bucle While Iteración 1<br>
Bucle While Iteración 2<br>
Bucle While Iteración 3`
            },
            {
                id: 'acumulativo-js',
                name: 'Acumulativo en JavaScript',
                category: 'Acumulativo',
                language: 'JavaScript',
                icon: 'fas fa-plus-circle',
                code: `// Suma acumulativa en JavaScript
let total = 0;
let jsOutput = "<h2>Suma Acumulativa en JavaScript:</h2>";
for (let i = 1; i <= 5; i++) {
    total += i; // total = total + i;
    jsOutput += "Suma hasta " + i + ": " + total + "<br>";
}
jsOutput += "<br><strong>El total acumulado es: " + total + "</strong>";
document.write(jsOutput);`,
                output: `<h2>Suma Acumulativa en JavaScript:</h2>
Suma hasta 1: 1<br>
Suma hasta 2: 3<br>
Suma hasta 3: 6<br>
Suma hasta 4: 10<br>
Suma hasta 5: 15<br>

<strong>El total acumulado es: 15</strong>`
            },
            {
                id: 'calculadora-php',
                name: 'Calculadora Simple PHP',
                category: 'Calculadora',
                language: 'PHP',
                icon: 'fas fa-calculator',
                code: `<?php
    $num1 = 10;
    $num2 = 5;
    $operacion = "suma"; // Puedes cambiar a "resta", "multiplicacion", "division"

    echo "<h2>Calculadora Simple en PHP:</h2>";
    echo "Número 1: $num1 <br>";
    echo "Número 2: $num2 <br>";
    echo "Operación: $operacion <br>";

    switch ($operacion) {
        case "suma":
            echo "Resultado: " . ($num1 + $num2) . "<br>";
            break;
        case "resta":
            echo "Resultado: " . ($num1 - $num2) . "<br>";
            break;
        case "multiplicacion":
            echo "Resultado: " . ($num1 * $num2) . "<br>";
            break;
        case "division":
            if ($num2 != 0) {
                echo "Resultado: " . ($num1 / $num2) . "<br>";
            } else {
                echo "Error: División por cero.";
            }
            break;
        default:
            echo "Operación no válida.";
    }
?>`,
                output: `<h2>Calculadora Simple en PHP:</h2>
Número 1: 10 <br>
Número 2: 5 <br>
Operación: suma <br>
Resultado: 15`
            },
            {
                id: 'calculadora-js',
                name: 'Calculadora Simple JS',
                category: 'Calculadora',
                language: 'JavaScript',
                icon: 'fas fa-calculator',
                code: `// Calculadora Simple en JavaScript
function calcular(num1, num2, operacion) {
    let output = "<h2>Calculadora Simple en JavaScript:</h2>";
    output += "Número 1: " + num1 + "<br>";
    output += "Número 2: " + num2 + "<br>";
    output += "Operación: " + operacion + "<br>";
    let resultado;
    switch (operacion) {
        case 'suma':
            resultado = num1 + num2;
            break;
        case 'resta':
            resultado = num1 - num2;
            break;
        case 'multiplicacion':
            resultado = num1 * num2;
            break;
        case 'division':
            if (num2 !== 0) {
                resultado = num1 / num2;
            } else {
                resultado = "Error: División por cero.";
            }
            break;
        default:
            resultado = "Operación no válida.";
    }
    output += "Resultado: " + resultado;
    return output;
}

document.write(calcular(20, 4, 'division'));`,
                output: `<h2>Calculadora Simple en JavaScript:</h2>
Número 1: 20<br>
Número 2: 4<br>
Operación: division<br>
Resultado: 5`
            },
        ];

        const optionButtonsContainer = document.getElementById('option-buttons-container');
        const searchInput = document.getElementById('search-input');
        const codeExecutionSection = document.getElementById('code-execution-section');
        const codeSectionTitle = document.getElementById('code-section-title');
        const codeContent = document.getElementById('code-content');
        const comparisonTableSection = document.getElementById('comparison-table-section');
        const comparisonTableBody = document.getElementById('comparison-table-body');

        // New elements for the checklist-button functionality
        const enableNewWindowExecutionCheckbox = document.getElementById('enableNewWindowExecution');
        const executeSingleCodeBtn = document.getElementById('executeSingleCodeBtn');
        const enableAllNewWindowExecutionCheckbox = document.getElementById('enableAllNewWindowExecution');
        const executeAllCodeBtn = document.getElementById('executeAllCodeBtn');

        let currentOptionId = null; // To keep track of the currently displayed option

        // Event listeners for the checkboxes to enable/disable buttons
        enableNewWindowExecutionCheckbox.addEventListener('change', () => {
            executeSingleCodeBtn.disabled = !enableNewWindowExecutionCheckbox.checked;
        });

        enableAllNewWindowExecutionCheckbox.addEventListener('change', () => {
            executeAllCodeBtn.disabled = !enableAllNewWindowExecutionCheckbox.checked;
        });


        // Function to generate the option buttons (only PHP and JS now)
        function generateOptionButtons(filter = '') {
            optionButtonsContainer.innerHTML = ''; // Clear existing buttons
            const lowerCaseFilter = filter.toLowerCase();

            optionsData.forEach(option => {
                const nameMatch = option.name.toLowerCase().includes(lowerCaseFilter);
                const categoryMatch = option.category.toLowerCase().includes(lowerCaseFilter);
                const languageMatch = option.language.toLowerCase().includes(lowerCaseFilter);

                if (nameMatch || categoryMatch || languageMatch) {
                    const buttonCol = document.createElement('div');
                    buttonCol.className = 'col-6 col-md-4 col-lg-3'; // Bootstrap columns

                    const button = document.createElement('button');
                    button.className = 'btn option-button w-100';
                    button.onclick = () => showCodeExecution(option.id);
                    button.innerHTML = `<i class="${option.icon}"></i><span>${option.name}</span>`;
                    button.setAttribute('data-category', option.category);
                    button.setAttribute('data-language', option.language);

                    buttonCol.appendChild(button);
                    optionButtonsContainer.appendChild(buttonCol);
                }
            });
        }

        // Function to display the code and execution section
        function showCodeExecution(id) {
            hideComparisonTable(); // Hide comparative table if visible
            const option = optionsData.find(opt => opt.id === id);
            if (option) {
                currentOptionId = id; // Store the ID of the current option
                codeSectionTitle.textContent = `${option.name} (${option.language})`;
                codeContent.innerHTML = `
                    <div class="code-block-container">
                        <span class="code-language-label">${option.language}</span>
                        <pre><code class="language-${option.language.toLowerCase()}">${escapeHtml(option.code)}</code></pre>
                    </div>
                    <h4>Salida / Ejecución Simulada:</h4>
                    <div class="code-output">${option.output}</div>
                `;
                // Reset checkbox and button state
                enableNewWindowExecutionCheckbox.checked = false;
                executeSingleCodeBtn.disabled = true;

                codeExecutionSection.style.display = 'block';
                // Scroll to the section
                codeExecutionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        // Function to hide the code and execution section
        function hideCodeExecutionSection() {
            codeExecutionSection.style.display = 'none';
            currentOptionId = null; // Clear the current option ID
            enableNewWindowExecutionCheckbox.checked = false; // Ensure checkbox is unchecked
            executeSingleCodeBtn.disabled = true; // Ensure button is disabled
        }

        // Function to show the comparative table
        function showComparisonTable() {
            hideCodeExecutionSection(); // Hide code section if visible
            comparisonTableBody.innerHTML = ''; // Clear existing rows

            optionsData.forEach(option => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${option.category}</td>
                    <td><i class="${option.icon}" style="font-size: 1.2rem; margin-right: 5px;"></i> ${option.language}</td>
                    <td class="code-cell">
                        <pre><code class="language-${option.language.toLowerCase()}">${escapeHtml(option.code)}</code></pre>
                    </td>
                    <td class="output-cell">
                        <div class="code-output">${option.output}</div>
                    </td>
                `;
                comparisonTableBody.appendChild(row);
            });

            // Reset checkbox and button state for comparative table
            enableAllNewWindowExecutionCheckbox.checked = false;
            executeAllCodeBtn.disabled = true;

            comparisonTableSection.style.display = 'block';
            // Scroll to the table
            comparisonTableSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Function to hide the comparative table
        function hideComparisonTable() {
            comparisonTableSection.style.display = 'none';
            enableAllNewWindowExecutionCheckbox.checked = false; // Ensure checkbox is unchecked
            executeAllCodeBtn.disabled = true; // Ensure button is disabled
        }

        // Function to escape HTML for display in <pre> tags
        function escapeHtml(text) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return text.replace(/[&<>"']/g, function(m) { return map[m]; });
        }

        // Function to handle execution in a new window for a single option
        function handleNewWindowExecution() {
            if (enableNewWindowExecutionCheckbox.checked && currentOptionId) {
                const option = optionsData.find(opt => opt.id === currentOptionId);
                if (option) {
                    openNewWindowWithContent(option.language, option.output, option.name);
                }
            }
        }

        // Function to handle execution in new windows for all options
        function handleAllNewWindowExecution() {
            if (enableAllNewWindowExecutionCheckbox.checked) {
                optionsData.forEach(option => {
                    openNewWindowWithContent(option.language, option.output, option.name);
                });
            }
        }

        // Function that opens a new window and writes the content
        function openNewWindowWithContent(language, content, title) {
            const newWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
            if (!newWindow) {
                alert('El navegador bloqueó la apertura de la nueva ventana. Por favor, deshabilita los bloqueadores de pop-ups.');
                return;
            }

            let htmlContent = '';
            if (language === 'PHP') {
                // For PHP, we simply show the simulated "output"
                htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} (PHP)</title>
    <style>
        body { background-color: #f0f0f0; color: #333; font-family: sans-serif; padding: 20px; }
        h2 { color: #007bff; }
        strong { color: #dc3545; }
    </style>
</head>
<body>
    <h1>Resultado PHP Simulado: ${title}</h1>
    <hr>
    ${content}
</body>
</html>`;
            } else if (language === 'JavaScript') {
                // For JavaScript, we inject the output which is already HTML-like
                htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} (JavaScript)</title>
    <style>
        body { background-color: #f0f0f0; color: #333; font-family: sans-serif; padding: 20px; }
        h2 { color: #007bff; }
        strong { color: #dc3545; }
    </style>
</head>
<body>
    <h1>Resultado JavaScript Simulado: ${title}</h1>
    <hr>
    <div id="js-output-area">${content}</div>
    </body>
</html>`;
            }

            newWindow.document.write(htmlContent);
            newWindow.document.close();
        }

        // Event listener for the search bar
        searchInput.addEventListener('keyup', (event) => {
            generateOptionButtons(event.target.value);
        });

        // Generate the buttons when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            generateOptionButtons();
        });
    