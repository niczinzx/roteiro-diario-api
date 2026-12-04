import service from '../services/registrosService.js'

async function listar(req, res) {
    try {
        const { atividade } = req.query
        const resultado = await service.listar(atividade)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados'
        })
    }

}
async function listarPorId(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await service.listarPorId(codReg)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as registros diários no banco de dados'
        })
    }

}
async function cadastrar(req, res) {
    try {
        const { atividade, status_atv } = req.body
        const resultado = await service.cadastrar(atividade, status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(201).json({
            mensagem: 'Registro cadastrado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar registros diários no banco de dados'
        })
    }

}
async function alterar(req, res) {
    try {
        const { codReg } = req.params
        const { atividade, status_atv } = req.body
        const resultado = await service.alterar(codReg, atividade, status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json({
            mensagem: 'Registro diário alterado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar registros diários no banco de dados'
        })
    }

}
async function excluir(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await service.excluir(codReg)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        return res.status(200).json({
            mensagem: 'Registro diário excluído com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir registros diários no banco de dados'
        })
    }

}

export default {
    listar, listarPorId, cadastrar, alterar, excluir
}
