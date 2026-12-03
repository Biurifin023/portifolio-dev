import { revalidateTag } from "next/cache"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
    const headerSecret = request.headers.get("x-prismic-webhook-secret")
    let bodySecret: string | undefined

    try {
        const body = (await request.json()) as { secret?: string }
        bodySecret = body.secret
    } catch {
        // Prismic always sends JSON; empty/invalid body is treated as no secret.
    }

    const incomingSecret = headerSecret ?? bodySecret
    const expectedSecret = process.env.PRISMIC_WEBHOOK_SECRET

    if (expectedSecret && incomingSecret !== expectedSecret) {
        return NextResponse.json({ message: "Invalid secret" }, { status: 401 })
    }

    revalidateTag("prismic", { expire: 0 })

    return NextResponse.json({ revalidated: true, now: Date.now() })
}
