const SHA256 = require('crypto-js/sha256');

const blockData = "Alice pays Bob 10 BTC";
let nonce = 0;
let hash = "";
const targetPrefix = "00000";

console.log("开始挖矿...");

while (true) {
    const testData = blockData + nonce;
    hash = SHA256(testData).toString();
    
    if (hash.startsWith(targetPrefix)) {
        console.log("挖矿成功！");
        console.log("nonce =", nonce);
        console.log("哈希 =", hash);
        break;
    }
    
    nonce++;
    if (nonce % 100000 === 0) {
        console.log("已尝试次数:", nonce);
    }
}