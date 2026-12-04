import repository from '../repository/registrosRepository.js'

async function listar(atividade) {
    if (atividade) {
        const linhas = await repository.buscarPorNome(atividade)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum atividade foi encontrada.'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }

}
async function listarPorId(codReg) {
    const registro = await repository.buscarPorId(codReg)
    if (!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado.'
        }
    }
    return { dados: registro }

}
async function cadastrar(atividade, status_atv) {
    if (!atividade) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Erro ao cadastrar.'
        }
    }
    const novoRegistro = await repository.inserir(atividade, status_atv)
    return { dados: novoRegistro }
}
async function alterar(codReg, atividade, status_atv) {
    if (!atividade) {
        return {
            erro: true,
            status: 400,
            mensagem: 'A atividade e obrigatoria.'
        }
    }
    const atualizado = await repository.atualizar(codReg, atividade, status_atv)
    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado para ser alterado.'
        }
    }
    return {
        dados: {
            codReg: Number(codReg),
            atividade,
            status_atv
        }
    }
}
async function excluir(codReg) {
    const excluido = await repository.deletar(codReg)
    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado para ser excluído.'
        }
    }
    return {
        erro: false
    }

}

export default { listar, listarPorId, cadastrar, alterar, excluir }

