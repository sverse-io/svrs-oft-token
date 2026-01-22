# SVRSOFT (LayerZero OFT v2) - Hardhat Starter

This project includes a single contract **SVRSOFT** (CVAI-style):
- Omnichain Fungible Token (OFT v2) using `@layerzerolabs/oapp-evm`
- **No lock / no vesting**
- Mints initial supply **only on `MAIN_CHAIN`**
- Helper: `transferDelegateAndOwnership()` and `initPeerOnEids()`

## Setup
```bash
npm i
cp .env.example .env
# edit .env values
```

## Compile
```bash
npm run compile
```

## Local deploy
```bash
npx hardhat node
npm run deploy:local
```

## Base deploy (example)
```bash
npm run deploy:base
```

> Notes:
> - You must set the correct `LZ_ENDPOINT` for the chain you deploy to.
> - `CHAIN_ID` / `MAIN_CHAIN` here are your **project chain identifiers** (as in CVAI-style code), not necessarily EVM chainId.
