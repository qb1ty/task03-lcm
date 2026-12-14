const NON_NEG_INT_RE = /^(0|[1-9]\d*)$/

function parseSingleNonNegativeBigInt(value) {
    if (typeof value !== "string" || !NON_NEG_INT_RE.test(value)) {
        return null
    }

    return BigInt(value)
}

function gcd(a, b) {
    while (b !== 0n) {
        const rest = a % b
        a = b
        b = rest
    }
    
    return a
}

function lcm(a, b) {
    if (a === 0n || b === 0n) {
        return 0n
    }

    return (a / gcd(a, b)) * b
}

export default function handler(req, res) {
    const x = parseSingleNonNegativeBigInt(req.query?.x)
    const y = parseSingleNonNegativeBigInt(req.query?.y)

    const output = x === null || y === null ? "NaN" : lcm(x, y).toString()

    res.setHeader("Content-Type", "text/plain; charset=utf-8")
    res.status(200).send(output)
}