// Creation code and runtime hashes in safe141.json from @safe-global/safe-contracts 1.4.1,
// build/artifacts/contracts/{SafeL2,proxies/SafeProxyFactory,proxies/SafeProxy}.sol.
import {
    Contract,
    ContractFactory,
    Interface,
    ZeroAddress,
    concat,
    getAddress,
    hexlify,
    keccak256,
    parseEther,
    randomBytes,
    zeroPadValue,
} from 'ethers';
import type { Signer } from 'ethers';
import code from './safe141.json';
const abi = [
    'function setup(address[],uint256,address,bytes,address,address,uint256,address)',
    'function getOwners() view returns(address[])',
    'function getThreshold() view returns(uint256)',
    'function nonce() view returns(uint256)',
    'function masterCopy() view returns(address)',
    'function approvedHashes(address,bytes32) view returns(uint256)',
    'function approveHash(bytes32)',
    'function getTransactionHash(address,uint256,bytes,uint8,uint256,uint256,uint256,address,address,uint256) view returns(bytes32)',
    'function execTransaction(address,uint256,bytes,uint8,uint256,uint256,uint256,address,address,bytes) returns(bool)',
];
export type Request = {
    safe: string;
    owners: string;
    to: string;
    amount: string;
    action: 'create' | 'approve' | 'execute' | 'check';
    expected?: string;
};
export async function majority(signer: Signer, r: Request) {
    const rpc = signer.provider!;
    if ((await rpc.getNetwork()).chainId !== 49406n)
        throw Error('Cyberia only');
    const me = getAddress(await signer.getAddress());
    const hash = async (a: string) => keccak256(await rpc.getCode(a));
    if (r.action === 'create') {
        const owners = r.owners
            .trim()
            .split(/[\s,]+/)
            .map(getAddress);
        if (
            owners.length < 2 ||
            new Set(owners).size !== owners.length ||
            !owners.includes(me) ||
            owners.some((o) => BigInt(o) < 2n)
        )
            throw Error('Include yourself and distinct owners');
        const init = new Interface(abi).encodeFunctionData('setup', [
            owners,
            Math.floor(owners.length / 2) + 1,
            ZeroAddress,
            '0x',
            ZeroAddress,
            ZeroAddress,
            0,
            ZeroAddress,
        ]);
        async function dependency(addr: string, artifact: typeof code.SafeL2) {
            if ((await hash(addr)) === artifact.hash) return addr;
            const contract = await new ContractFactory(
                [],
                artifact.bytecode,
                signer,
            ).deploy();
            await contract.waitForDeployment();
            return contract.getAddress();
        }
        const singleton = await dependency(
            '0x29fcB43b46531BcA003ddC8FCB67FFE91900C762',
            code.SafeL2,
        );
        const factory = new Contract(
            await dependency(
                '0x4e1DCf7AD4e460CfD30791CCC4F9c8a4f820ec67',
                code.SafeProxyFactory,
            ),
            [
                'function createProxyWithNonce(address,bytes,uint256) returns(address)',
            ],
            signer,
        );
        const args = [singleton, init, hexlify(randomBytes(32))];
        const address = await factory.createProxyWithNonce.staticCall(...args);
        await (await factory.createProxyWithNonce(...args)).wait();
        return { address: String(address), status: 'Safe ✓', id: '' };
    }
    const address = getAddress(r.safe);
    const safe = new Contract(address, abi, signer);
    if (
        (await hash(address)) !== code.SafeProxy.hash ||
        (await hash(await safe.masterCopy())) !== code.SafeL2.hash
    )
        throw Error('Expected Safe L2 1.4.1');
    const owners: string[] = await safe.getOwners();
    const need = Number(await safe.getThreshold());
    if (!owners.includes(me) || need <= owners.length / 2)
        throw Error('Majority Safe owner required');
    const to = getAddress(r.to),
        value = parseEther(r.amount);
    if (value <= 0n || to === ZeroAddress) throw Error('Invalid transfer');
    const args = [to, value, '0x', 0, 0, 0, 0, ZeroAddress, ZeroAddress];
    const id: string = await safe.getTransactionHash(
        ...args,
        await safe.nonce(),
    );
    const approved = (
        await Promise.all(
            owners.map(async (o) =>
                (await safe.approvedHashes(o, id)) ? o : '',
            ),
        )
    )
        .filter(Boolean)
        .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    const status = approved.length + '/' + need + ' · ' + id;
    if (r.action === 'check') return { address, status, id };
    if (id !== r.expected) throw Error('Review again');
    if (r.action === 'approve') {
        if (approved.includes(me)) throw Error('Already approved');
        await (await safe.approveHash(id)).wait();
    } else {
        if (approved.length < need) throw Error(status);
        const signatures = concat(
            approved
                .slice(0, need)
                .flatMap((o) => [
                    zeroPadValue(o, 32),
                    zeroPadValue('0x', 32),
                    '0x01',
                ]),
        );
        await (await safe.execTransaction(...args, signatures)).wait();
    }
    return { address, status: r.action + ' ✓ ' + id, id: '' };
}
