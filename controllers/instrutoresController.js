import service from '../services/instrutoresService.js'

async function listar(req, res) {
    try {
        const { nome_inst } = req.query
        const resultado = await service.listar(nome_inst)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar os instrutores no banco de dados'
        })
    }

}
async function listarPorId(req, res) {
    try {
        const { codInst } = req.params
        const resultado = await service.listarPorId(codInst)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar os instrutores no banco de dados'
        })
    }

}
async function cadastrar(req, res) {
    try {
        const { nome_inst, especialidade, telefone } = req.body
        const resultado = await service.cadastrar(nome_inst, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(201).json({
            mensagem: 'Instrutor cadastrado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar instrutores no banco de dados'
        })
    }

}
async function alterar(req, res) {
    try {
        const { codInst } = req.params
        const { nome_inst, especialidade, telefone } = req.body
        const resultado = await service.alterar(codInst, nome_inst, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json({
            mensagem: 'Instrutor alterado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar instrutores no banco de dados'
        })
    }

}
async function excluir(req, res) {
    try {
        const { codInst } = req.params
        const resultado = await service.excluir(codInst)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json({
            mensagem: 'Instrutor excluído com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir instrutores no banco de dados'
        })
    }

}

export default {
    listar, listarPorId, cadastrar, alterar, excluir
}
