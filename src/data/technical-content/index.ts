
import type { TechnicalBranchContent } from './types';

import civil from './civil';
import cse from './cse';
import ece from './ece';
import eee from './eee';
import it from './it';
import mechanical from './mechanical';

// All supported engineering branches
export const technicalContent: Record<
  string,
  TechnicalBranchContent
> = {
  civil,

  mech: mechanical,
  mechanical,

  eee,
  ece,

  // Computer Science & Engineering (General)
  cse,

  // Information Technology
  it,
};

// Find subject content for the selected branch and semester
export function getSubjectContent(
  branchId: string,
  semester: string,
  subjectName: string
): TechnicalBranchContent['subjects'][number] | undefined {
  const normalizedBranch = branchId.trim().toLowerCase();
  const normalizedSemester = semester.trim();
  const normalizedSubject = subjectName.trim().toLowerCase();

  const branch = technicalContent[normalizedBranch];

  if (!branch) {
    console.warn(`Technical branch not found: ${normalizedBranch}`);
    return undefined;
  }

  const subject = branch.subjects.find(
    item =>
      item.semester.trim() === normalizedSemester &&
      item.name.trim().toLowerCase() === normalizedSubject
  );

  if (!subject) {
    console.warn(
      `Subject not found: ${normalizedSubject}, Semester: ${normalizedSemester}, Branch: ${normalizedBranch}`
    );
  }

  return subject;
}
