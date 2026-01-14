import type { Rule } from "../models/Rule";

export type EmailInput = {
  subject: string;
  from: string;
};

function normalize(s: string) {
  return s.trim().toLowerCase();
}

export function ruleMatchesEmail(rule: Pick<Rule, "condition" | "enabled">, email: EmailInput): boolean {
  if (!rule.enabled) return false;

  const fieldValue = rule.condition.field === "subject" ? email.subject : email.from;
  const candidate = normalize(fieldValue ?? "");
  const expected = normalize(rule.condition.value ?? "");

  if (rule.condition.field === "subject" && rule.condition.operator === "contains") {
    return candidate.includes(expected);
  }

  if (rule.condition.field === "from" && rule.condition.operator === "equals") {
    return candidate === expected;
  }

  // Any other combo is currently unsupported by the spec
  return false;
}

