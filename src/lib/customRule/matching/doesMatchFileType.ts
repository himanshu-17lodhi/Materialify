import { CustomRule } from '@/settings/data';
export type CustomRuleFileType = 'file' | 'folder';

export default function doesMatchFileType(
  rule: CustomRule,
  fileType: CustomRuleFileType,
): boolean {
  return (
    rule.for === 'everything' ||
    (rule.for === 'files' && fileType === 'file') ||
    (rule.for === 'folders' && fileType === 'folder')
  );
}
