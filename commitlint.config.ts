import type { UserConfig } from "@commitlint/types"
import { RuleConfigSeverity } from "@commitlint/types"

// https://commitlint.js.org/
const config: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "body-max-line-length": [RuleConfigSeverity.Disabled],
    "footer-max-line-length": [RuleConfigSeverity.Disabled],
    "header-case": [RuleConfigSeverity.Disabled],
    "subject-case": [RuleConfigSeverity.Disabled],
    "body-case": [RuleConfigSeverity.Disabled],
  },
}

export default config
