import process from 'node:process'

const maxRequestBytes = 32_768
const emailPattern = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i
const requestIdPattern = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i

export async function POST(request) {
    const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
    if (contentType !== 'application/json') {
        return Response.json({ error: 'invalid' }, { status: 415 })
    }

    if (Number(request.headers.get('content-length')) > maxRequestBytes) {
        return Response.json({ error: 'invalid' }, { status: 413 })
    }

    let fields
    try {
        const body = await request.text()
        if (new TextEncoder().encode(body).length > maxRequestBytes) {
            return Response.json({ error: 'invalid' }, { status: 413 })
        }
        fields = JSON.parse(body)
    } catch {
        return Response.json({ error: 'invalid' }, { status: 400 })
    }

    if (typeof fields?.website === 'string' && fields.website.trim()) {
        return Response.json({ ok: true })
    }

    if (typeof fields?.name !== 'string' || typeof fields.email !== 'string' ||
        typeof fields.message !== 'string' || typeof fields.requestId !== 'string') {
        return Response.json({ error: 'invalid' }, { status: 400 })
    }

    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()

    if (!name || name.length > 100 || email.length > 254 || !emailPattern.test(email) ||
        !message || message.length > 5000 || !requestIdPattern.test(fields.requestId)) {
        return Response.json({ error: 'invalid' }, { status: 400 })
    }

    const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env
    if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
        console.error('Contact email is missing its Resend configuration.')
        return Response.json({ error: 'unavailable' }, { status: 503 })
    }

    try {
        const result = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${RESEND_API_KEY}`,
                'Content-Type': 'application/json',
                'Idempotency-Key': `portfolio-contact/${fields.requestId}`,
            },
            body: JSON.stringify({
                from: CONTACT_FROM_EMAIL,
                to: [CONTACT_TO_EMAIL],
                reply_to: email,
                subject: 'New portfolio contact',
                text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            }),
            signal: AbortSignal.timeout(10_000),
        })

        if (!result.ok) {
            const error = await result.json().catch(() => null)
            const code = error?.name
            const errorCode = typeof code === 'string' && /^[a-z_]{1,60}$/.test(code) ? code : 'unknown'
            console.error(`Resend rejected a contact email with status ${result.status} (${errorCode})`)
            return Response.json({ error: 'unavailable' }, { status: 502 })
        }
    } catch {
        console.error('The contact endpoint could not reach Resend.')
        return Response.json({ error: 'unavailable' }, { status: 502 })
    }

    return Response.json({ ok: true })
}
