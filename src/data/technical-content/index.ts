
import type { TechnicalBranchContent } from './types';

import civil from './civil';
import cse from './cse';
import ece from './ece';
import eee from './eee';
import it from './it';
import mechanical from './mechanical';

export const technicalContent: Record<string, TechnicalBranchContent> = {
  civil,
  mech: mechanical,
  mechanical,
  eee,
  ece,
  cse,
  it,
};

export function getSubjectContent(
  branchId: string,
  semester: string,
  subjectName: string
) {
  const branch = technicalContent[branchId.toLowerCase()];

  if (!branch) return undefined;

  return branch.subjects.find(
    subject =>
      subject.semester === semester &&
      subject.name.trim().toLowerCase() ===
        subjectName.trim().toLowerCase()
  );
}
