const { ethers } = require("ethers");

// 替换成你从 Alchemy 复制的完整 URL
const RPC_URL = "https://eth-sepolia.g.alchemy.com/v2/hiIUSU4de9_KQx7q5rIYe";

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    console.log("正在连接 Sepolia 测试网 (Alchemy)...");
    
    // 获取最新区块号
    const blockNumber = await provider.getBlockNumber();
    console.log("✅ 最新区块号:", blockNumber);
    
    // 获取该区块的详细信息
    const block = await provider.getBlock(blockNumber);
    console.log("区块时间戳:", block.timestamp);
    console.log("交易数量:", block.transactions.length);
    console.log("矿工地址:", block.miner);
    console.log("区块哈希:", block.hash);
}

main().catch(err => {
    console.error("❌ 错误:", err.message);
});