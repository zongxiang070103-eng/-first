const { ethers } = require("ethers");

// 使用你之前成功运行的 Sepolia RPC URL
const RPC_URL = "https://eth-mainnet.g.alchemy.com/v2/Jf0oeHsHA-HqA5kKegexI";

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    
    // 一个 Sepolia 测试网上的地址（可以是矿工地址，或你随便找的）
    const address = "0x0000006916a87b82333f4245046623b23794C65C";
    
    const balance = await provider.getBalance(address);
    console.log("地址:", address);
    console.log("余额:", ethers.formatEther(balance), "ETH");
}

main().catch(console.error);