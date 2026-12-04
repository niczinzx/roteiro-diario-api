import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query('select * from tbEquipamentos')
    return linhas
}

async function buscarPorNome(nome_equip) {
    const sql = 'select * from tbEquipamentos where nome_equip like ?'
    const [linhas] = await conexao.query(sql, [`%${nome_equip}%`])
    return linhas
}

async function buscarPorId(codEquip) {
    const [linhas] = await conexao.query(
        'select * from tbEquipamentos where codEquip = ?', [codEquip])
    return linhas[0]
}

async function inserir(nome_equip, quantidade, status_equip) {
    const sql = 'insert into tbEquipamentos(nome_equip, quantidade, status_equip) values(?, ?, ?)'
    const dados = [nome_equip, quantidade, status_equip ?? null]
    const [resultado] = await conexao.query(sql, dados)

    return {
        codEquip: resultado.insertId,
        nome_equip,
        quantidade,
        status_equip: status_equip ?? null
    }
}

async function atualizar(codEquip, nome_equip, quantidade, status_equip) {
    const sql = 'update tbEquipamentos set nome_equip = ?, quantidade = ?, status_equip = ? where codEquip = ?'
    const dados = [nome_equip, quantidade, status_equip ?? null, codEquip]
    const [resultado] = await conexao.query(sql, dados)
    return resultado.affectedRows > 0
}

async function deletar(codEquip) {
    const [resultado] = await conexao.query(
        'delete from tbEquipamentos where codEquip = ?', [codEquip])
    return resultado.affectedRows > 0
}

export default {
    buscarTodos,
    buscarPorNome,
    buscarPorId,
    inserir,
    atualizar,
    deletar
}
