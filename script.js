const clienteNome = document.getElementById('clienteNome');
const clienteEmail = document.getElementById('clienteEmail');
const addClienteBtn = document.getElementById('addCliente');
const listaClientes = document.getElementById('listaClientes');

addClienteBtn.addEventListener('click', () => {
    
fetch('https://crudcrud.com/api/c49feb06f557483ba1b0c3bd63f728c8/clientes', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        nome: clienteNome.value,
        email: clienteEmail.value
    })
}).then(response => response.json())
  .then(data => console.log('Success:', data))
  .catch((error) => {
    console.error('Error:', error);
  });
    
    const nomeCliente = clienteNome.value;
    const emailCliente = clienteEmail.value;

    const novoCliente = document.createElement('li');
    novoCliente.textContent = `${nomeCliente} | ${emailCliente}`;
    listaClientes.appendChild(novoCliente);
    
    const removerBotao = document.createElement('button');
    removerBotao.textContent = 'X';
    novoCliente.appendChild(removerBotao);

    removerBotao.addEventListener('click', () => {
        listaClientes.removeChild(novoCliente);

        fetch(`https://crudcrud.com/api/c49feb06f557483ba1b0c3bd63f728c8/clientes/${clienteEmail}`, {
            method: 'DELETE'
        }).then(response => {
            if (response.ok) {
                console.log('Cliente removido com sucesso');
            } else {
                console.error('Erro ao remover cliente');
            }
        });

    });
});



