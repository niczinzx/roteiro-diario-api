import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query('select * from tbRegistrosDiarios')
    return linhas
}
async function buscarPorNome(atividade) {
    const sql = 'select * from tbRegistrosDiarios where atividade like ?'
    const [linhas] = await conexao.query(sql, [`%${atividade}%`])
    return linhas
}
async function buscarPorId(codReg) {
    const [linhas] = await conexao.query(
        'select * from tbRegistrosDiarios where codReg = ?', [codReg])
    return linhas[0]

}
async function inserir(atividade, status_atv) {
    const sql = 'insert into tbRegistrosDiarios(atividade,status_atv) values(?, ?)'
    const [resultado] = await conexao.query(sql, [atividade, status_atv ?? null])

    return {
        codReg: resultado.insertId,
        atividade,
        status_atv: status_atv ?? null
    }

}
async function atualizar(codReg, atividade, status_atv) {
    const sql = 'update tbRegistrosDiarios set atividade = ?, status_atv = ? where codReg = ?'
    const [resultado] = await conexao.query(sql, [atividade, status_atv ?? null, codReg])
    return resultado.affectedRows > 0

}
async function deletar(codReg) {
    const sql = 'delete from tbRegistrosDiarios where codReg = ?'
    const [resultado] = await conexao.query(sql,[codReg])
    return resultado.affectedRows > 0

}
export default {
    buscarTodos, buscarPorNome,
    buscarPorId, inserir,
    atualizar, deletar
}
