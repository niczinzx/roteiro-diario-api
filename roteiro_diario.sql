-- Cria o banco sem apagar dados existentes.
create database if not exists dbRoterioDiario;

-- acessando o banco de dados criado
use dbRoterioDiario;

-- criando as tabelas do banco de dados
create table if not exists tbRegistrosDiarios(
codReg int not null auto_increment,
atividade varchar(100) not null,
status_atv varchar(50),
primary key(codReg));

create table if not exists tbInstrutores(
codInst int not null auto_increment,
nome_inst varchar(100) not null,
especialidade varchar(100),
telefone varchar(20),
primary key(codInst));

create table if not exists tbEquipamentos(
codEquip int not null auto_increment,
nome_equip varchar(100) not null,
quantidade int not null,
status_equip varchar(50),
primary key(codEquip));

-- visualizando as tabelas criadas
show tables;

-- visualizando as estruturas das tabelas criadas
desc tbRegistrosDiarios;

-- inserindo registros nas tabelas

insert into tbRegistrosDiarios(atividade,status_atv)
select 'Canoagem','alugado' where not exists (select 1 from tbRegistrosDiarios where atividade='Canoagem');
insert into tbRegistrosDiarios(atividade,status_atv)
select 'Paraquedismo','disponivel' where not exists (select 1 from tbRegistrosDiarios where atividade='Paraquedismo');
insert into tbRegistrosDiarios(atividade,status_atv)
select 'Arco e flecha','reservado' where not exists (select 1 from tbRegistrosDiarios where atividade='Arco e flecha');
insert into tbRegistrosDiarios(atividade,status_atv)
select 'Hipismo','disponivel' where not exists (select 1 from tbRegistrosDiarios where atividade='Hipismo');
insert into tbRegistrosDiarios(atividade,status_atv)
select 'Escalagem','alugado' where not exists (select 1 from tbRegistrosDiarios where atividade='Escalagem');

insert into tbInstrutores(nome_inst,especialidade,telefone)
select 'Mariana Costa','Canoagem','11987654321' where not exists (select 1 from tbInstrutores where nome_inst='Mariana Costa');
insert into tbInstrutores(nome_inst,especialidade,telefone)
select 'Rafael Almeida','Paraquedismo','11912345678' where not exists (select 1 from tbInstrutores where nome_inst='Rafael Almeida');
insert into tbInstrutores(nome_inst,especialidade,telefone)
select 'Beatriz Santos','Hipismo','11945678901' where not exists (select 1 from tbInstrutores where nome_inst='Beatriz Santos');

insert into tbEquipamentos(nome_equip,quantidade,status_equip)
select 'Canoa',4,'disponivel' where not exists (select 1 from tbEquipamentos where nome_equip='Canoa');
insert into tbEquipamentos(nome_equip,quantidade,status_equip)
select 'Colete salva-vidas',12,'disponivel' where not exists (select 1 from tbEquipamentos where nome_equip='Colete salva-vidas');
insert into tbEquipamentos(nome_equip,quantidade,status_equip)
select 'Arco e flecha',8,'reservado' where not exists (select 1 from tbEquipamentos where nome_equip='Arco e flecha');

-- visualizando os registros/dados nas tabelas
select * from tbRegistrosDiarios;
select * from tbInstrutores;
select * from tbEquipamentos;

-- busca por nome
select * from tbRegistrosDiarios where atividade like '%i%';

-- busca por código
select * from tbRegistrosDiarios where codReg = 3;

-- alterando registros diários
-- update tbRegistrosDiarios set atividade=?, status_atv=? where codReg=?;

-- excluindo registro diários
-- delete from tbRegistrosDiarios where codReg = ?
