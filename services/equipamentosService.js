import repository from '../repository/equipamentosRepository.js'

async function listar(nome_equip) {
    if (nome_equip) {
        const linhas = await repository.buscarPorNome(nome_equip)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum equipamento foi encontrado.'
            }
        }
        return { dados: linhas }
    }

    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}

async function listarPorId(codEquip) {
    const equipamento = await repository.buscarPorId(codEquip)
    if (!equipamento) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento nao encontrado.'
        }
    }
    return { dados: equipamento }
}

async function cadastrar(nome_equip, quantidade, status_equip) {
    if (!nome_equip || !Number.isInteger(quantidade) || quantidade < 0) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Nome e quantidade sao obrigatorios.'
        }
    }
    const novoEquipamento = await repository.inserir(nome_equip, quantidade, status_equip)
    return { dados: novoEquipamento }
}

async function alterar(codEquip, nome_equip, quantidade, status_equip) {
    if (!nome_equip || !Number.isInteger(quantidade) || quantidade < 0) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Nome e quantidade sao obrigatorios.'
        }
    }

    const atualizado = await repository.atualizar(codEquip, nome_equip, quantidade, status_equip)
    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento nao encontrado para ser alterado.'
        }
    }

    return {
        dados: {
            codEquip: Number(codEquip),
            nome_equip,
            quantidade,
            status_equip: status_equip ?? null
        }
    }
}

async function excluir(codEquip) {
    const excluido = await repository.deletar(codEquip)
    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento nao encontrado para ser excluido.'
        }
    }
    return { erro: false }
}

export default { listar, listarPorId, cadastrar, alterar, excluir }
