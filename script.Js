// Aguarda o conteúdo da página ser totalmente carregado para executar o script
document.addEventListener('DOMContentLoaded', function() {

    // Seleciona os elementos do DOM com os quais vamos interagir
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const tableBody = document.getElementById('contacts-table-body');

    // Adiciona um "escutador" de eventos para o envio do formulário
    contactForm.addEventListener('submit', function(event) {
        // 1. Previne o comportamento padrão do formulário (que é recarregar a página)
        event.preventDefault();

        // 2. Captura os valores dos campos de input, removendo espaços em branco
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();

        // 3. Verifica se os campos não estão vazios
        if (name === '' || phone === '') {
            alert('Por favor, preencha ambos os campos.');
            return; // Interrompe a execução da função se os campos estiverem vazios
        }

        // 4. Cria os novos elementos da tabela
        const newRow = document.createElement('tr'); // Cria uma nova linha <tr>
        const nameCell = document.createElement('td'); // Cria uma célula <td> para o nome
        const phoneCell = document.createElement('td'); // Cria uma célula <td> para o telefone

        // 5. Define o conteúdo de texto das células com os valores capturados
        nameCell.textContent = name;
        phoneCell.textContent = phone;

        // 6. Adiciona as células à nova linha
        newRow.appendChild(nameCell);
        newRow.appendChild(phoneCell);

        // 7. Adiciona a nova linha ao corpo da tabela
        tableBody.appendChild(newRow);

        // 8. Limpa os campos do formulário para a próxima entrada
        nameInput.value = '';
        phoneInput.value = '';

        // Opcional: Foca no campo de nome para facilitar a adição de um novo contato
        nameInput.focus();
    });
});