export async function removerCliente(_id) {
    try {
        const response = await fetch(`https://crudcrud.com/api/c49feb06f557483ba1b0c3bd63f728c8/clientes/${_id}`, {
            method: 'DELETE'
        });
        console.log('Cliente removido com sucesso.');
    } 
    catch {
        console.error('Erro ao remover cliente. Tente novamente mais tarde.');
    }
};

export function addClienteTab(nomeCliente, emailCliente,listaClientes) {
    
    const novoCliente = document.createElement('li');
    novoCliente.textContent = `${nomeCliente} | ${emailCliente}`;
    listaClientes.appendChild(novoCliente);
    return novoCliente;
};

export function criarBotaoRemover(clienteAdd) {
    const removerBotao = document.createElement('button');
        removerBotao.textContent = 'X';
        clienteAdd.appendChild(removerBotao);
}