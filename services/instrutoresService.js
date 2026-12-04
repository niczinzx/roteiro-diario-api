import repository from '../repository/instrutoresRepository.js'

async function listar(nome_inst) {
    if (nome_inst) {
        const linhas = await repository.buscarPorNome(nome_inst)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum nome foi encontrado.'
            }
        }
        return { dados: linhas}
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas}
}

async function listarPorId(codInst) {
    const registro = await repository.buscarPorId(codInst)
    if(!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado.'
        }
    }
    return { dados: registro }
}

async function cadastrar(nome_inst, especialidade, telefone) {
    if (!nome_inst) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Erro ao cadastrar.'
        }
    }
    const novoRegistro = await repository.inserir(nome_inst, especialidade, telefone)
    return { dados: novoRegistro }
}

async function alterar (codInst, nome_inst, especialidade, telefone) {
    if (!nome_inst) {
        return {
            erro: true,
            status: 400,
            mensagem: 'O nome do instrutor e obrigatorio.'
        }
    }
    const atualizado = await repository.atualizar(codInst, nome_inst, especialidade, telefone)
    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado para ser alterado.'
        }
    }
    return  {
        dados: {
            codInst: Number(codInst),
            nome_inst,
            especialidade: especialidade ?? null,
            telefone: telefone ?? null
        }
    }
}

async function excluir (codInst) {
    const excluido = await repository.deletar(codInst)
    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado para ser excluido.'
        }
    }
    return {
        erro: false
    }
}

export default { listar, listarPorId, cadastrar, alterar, excluir}

