// 引入 crypto-js 库中的 SHA256 函数
const SHA256 = require('crypto-js/sha256');

// 要计算哈希的数据
const data = "hello";

// 计算哈希，并转为十六进制字符串
const hash = SHA256(data).toString();

// 打印结果
console.log("输入数据:", data);
console.log("SHA256哈希:", hash);