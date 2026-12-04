import service from '../services/equipamentosService.js'

async function listar(req, res) {
    try {
        const { nome_equip } = req.query
        const resultado = await service.listar(nome_equip)
        if (resultado.erro) {
            return res.status(resultado.status).json({ mensagem: resultado.mensagem })
        }
        return res.status(200).json(resultado.dados)
    } catch (error) {
        return res.status(500).json({ mensagem: 'Erro ao buscar equipamentos no banco de dados.' })
    }
}

async function listarPorId(req, res) {
    try {
        const { codEquip } = req.params
        const resultado = await service.listarPorId(codEquip)
        if (resultado.erro) {
            return res.status(resultado.status).json({ mensagem: resultado.mensagem })
        }
        return res.status(200).json(resultado.dados)
    } catch (error) {
        return res.status(500).json({ mensagem: 'Erro ao buscar equipamento no banco de dados.' })
    }
}

async function cadastrar(req, res) {
    try {
        const { nome_equip, quantidade, status_equip } = req.body
        const resultado = await service.cadastrar(nome_equip, quantidade, status_equip)
        if (resultado.erro) {
            return res.status(resultado.status).json({ mensagem: resultado.mensagem })
        }
        return res.status(201).json({
            mensagem: 'Equipamento cadastrado com sucesso.',
            equipamento: resultado.dados
        })
    } catch (error) {
        return res.status(500).json({ mensagem: 'Erro ao cadastrar equipamento no banco de dados.' })
    }
}

async function alterar(req, res) {
    try {
        const { codEquip } = req.params
        const { nome_equip, quantidade, status_equip } = req.body
        const resultado = await service.alterar(codEquip, nome_equip, quantidade, status_equip)
        if (resultado.erro) {
            return res.status(resultado.status).json({ mensagem: resultado.mensagem })
        }
        return res.status(200).json({
            mensagem: 'Equipamento alterado com sucesso.',
            equipamento: resultado.dados
        })
    } catch (error) {
        return res.status(500).json({ mensagem: 'Erro ao alterar equipamento no banco de dados.' })
    }
}

async function excluir(req, res) {
    try {
        const { codEquip } = req.params
        const resultado = await service.excluir(codEquip)
        if (resultado.erro) {
            return res.status(resultado.status).json({ mensagem: resultado.mensagem })
        }
        return res.status(200).json({ mensagem: 'Equipamento excluido com sucesso.' })
    } catch (error) {
        return res.status(500).json({ mensagem: 'Erro ao excluir equipamento no banco de dados.' })
    }
}

export default { listar, listarPorId, cadastrar, alterar, excluir }
