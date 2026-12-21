import { CustomRule } from '@/settings/data';
export default function doesMatchPath(rule: CustomRule, path: string): boolean {
  const toMatch = rule.useFilePath ? path : path.split('/').pop();
  try {
    const regex = new RegExp(rule.rule);
    if (toMatch.match(regex)) {
      return true;
    }
  } catch {
    return toMatch.includes(rule.rule);
  }
  return false;
}
