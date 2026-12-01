// The schema of environment variables this site owns.

import { object } from "remix/data-schema"

const siteEnvShape = {}

export const siteEnvSchema = object(siteEnvShape, { unknownKeys: "strip" })
