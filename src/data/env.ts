import { DEPLOY_PRIME_URL, URL } from "astro:env/client"

export const SERVER_URL =
  process.env.NODE_ENV === "production" ? URL : DEPLOY_PRIME_URL

export { GITHUB_REPO_URL } from "astro:env/client"
