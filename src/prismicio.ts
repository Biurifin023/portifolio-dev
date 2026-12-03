import {
    createClient as createPrismicClient,
    type ClientConfig,
} from "@prismicio/client"
// Augmenta RequestInitLike com opções `next` do App Router.
import "@prismicio/next"

export const repositoryName = process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT

export function createClient(config: ClientConfig = {}) {
    if (!repositoryName) {
        throw new Error(
            "NEXT_PUBLIC_PRISMIC_ENVIRONMENT não está definido no .env.local"
        )
    }

    return createPrismicClient(repositoryName, {
        ...config,
        fetchOptions: {
            cache: "force-cache",
            next: { tags: ["prismic"] },
            ...config.fetchOptions,
        },
    })
}
