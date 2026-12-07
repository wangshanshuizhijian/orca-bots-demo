// 用于演示 GitHub 评论触发 Orca bot 评审的示例代码
// 故意保留几个典型缺陷，方便评审产出具体意见

const db = require('./db');

// 1) SQL 直接拼接用户输入
async function findUserByName(name) {
  const sql = "SELECT * FROM users WHERE name = '" + name + "'";
  return db.query(sql);
}

// 2) 弱比较 + 未校验空值
function isAdmin(user) {
  if (user.role == 'admin') {
    return true;
  }
  return false;
}

// 3) 循环里串行 await，且未处理异常
async function loadAll(ids) {
  const out = [];
  for (let i = 0; i < ids.length; i++) {
    const row = await db.query('SELECT * FROM items WHERE id = $1', [ids[i]]);
    out.push(row.rows[0]);
  }
  return out;
}

module.exports = { findUserByName, isAdmin, loadAll };
