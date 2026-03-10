async function connect() {
    if (globalThis.connection && globalThis.connection.state !=="disconnected")
        return globalThis.connection;
const mysql = require ("mysql2/promise");
const connection = await mysql.creatconnection(
    "mysql://root:escola@localhost:3306/exmynode"    
);
console.log("conectou no mysql");
globalThis.connectin = connection;
return connection; 
}     
async function insertCustomer(produtos){
    const conn = await connect();
    const sql = "insert into produtos(descricao,quantidade) values (?,?);";
    const values = (prod.descricao,prod.quantidade);
    await conn.query(sql,valeus);

}

module.exports = {selectProdutos};
