import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query('select * from tbInstrutores')
    return linhas
}

async function buscarPorNome(nome_inst) {
    const sql = 'select * from tbInstrutores where nome_inst like ?'
    const [linhas] = await conexao.query (sql, [`%${nome_inst}%`])
    return linhas
}

async function buscarPorId(codInst) {
    const [linhas] = await conexao.query(
        'select * from tbInstrutores where codInst = ?', [codInst])
    return linhas[0]
}

async function inserir(nome_inst, especialidade, telefone) {
    const sql = 'insert into tbInstrutores(nome_inst, especialidade, telefone) values(?, ?, ?)'
    const dados = [nome_inst, especialidade ?? null, telefone ?? null]
    const [resultado] = await conexao.query(sql, dados)

    return {
        codInst: resultado.insertId,
        nome_inst,
        especialidade: especialidade ?? null,
        telefone: telefone ?? null
    }
}

async function atualizar(codInst, nome_inst, especialidade, telefone) {
    const sql = 'update tbInstrutores set nome_inst = ?, especialidade = ?, telefone = ? where codInst = ?'
    const dados = [nome_inst, especialidade ?? null, telefone ?? null, codInst]
    const [resultado] = await conexao.query(sql, dados)
    return resultado.affectedRows > 0
}

async function deletar(codInst) {
    const sql = 'delete from tbInstrutores where codInst = ?'
    const [resultado] = await conexao.query(sql, [codInst])
    return resultado.affectedRows > 0
}

export default {
    buscarTodos, buscarPorNome,
    buscarPorId, inserir,
    atualizar, deletar
}
