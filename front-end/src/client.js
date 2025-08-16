import SanityClient from "@sanity/client"
import imageUrlBuilder from "@sanity/image-url"

export const client = SanityClient({
    projectId: import.meta.env.VITE_PROJECT_ID,
    dataset: "websitetraildataset",
    appVersion: "2023-02-05",
    token: import.meta.env.VITE_PROJECT_TOKEN,
    useCdn: true,
})

const builder = imageUrlBuilder(client)

export const urlFor = (source) => {
    return builder.image(source)
}