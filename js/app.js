import { removerCliente,addClienteTab,criarBotaoRemover } from './utils.js';
import {clienteNome,clienteEmail,addClienteBtn,listaClientes} from './classes.js';

addClienteBtn.addEventListener('click', async () => {
    
try {
        // 2. Enviar para o servidor primeiro
    const response = await fetch('https://crudcrud.com/api/c49feb06f557483ba1b0c3bd63f728c8/clientes', 
        { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: clienteNome.value, email: clienteEmail.value })
    });

        const novoClienteData = await response.json();
        console.log('Cliente adicionado com sucesso:', novoClienteData);

        const clienteAdd = addClienteTab(clienteNome.value, clienteEmail.value, listaClientes);
        const botaoX = criarBotaoRemover(clienteAdd);

        botaoX.addEventListener('click', () => {
        listaClientes.removeChild(clienteAdd);
        removerCliente(novoClienteData._id);
    });

    clienteNome.value = '';
    clienteEmail.value = '';
}

catch(error){
    console.error('Erro:', error);
    alert('Erro ao adicionar cliente.');
  }
});
   


    




