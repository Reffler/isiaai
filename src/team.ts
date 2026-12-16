/**
 * The team wall in "About us".
 *
 * To add someone: replace the name and role, put a square-ish portrait (about 600 × 750 px)
 * in public/team/ and set `photo: 'team/<file>.jpg'`.
 * Without a photo, a placeholder portrait is drawn. Remove entries you don't need.
 */
export interface Member {
  name: string;
  role: string;
  photo?: string;
}

export const team: Member[] = [
  { name: 'Employee 1', role: 'Role' },
  { name: 'Employee 2', role: 'Role' },
  { name: 'Employee 3', role: 'Role' },
  { name: 'Employee 4', role: 'Role' },
  { name: 'Employee 5', role: 'Role' },
  { name: 'Employee 6', role: 'Role' },
  { name: 'Employee 7', role: 'Role' },
  { name: 'Employee 8', role: 'Role' },
  { name: 'Employee 9', role: 'Role' },
  { name: 'Employee 10', role: 'Role' },
  { name: 'Employee 11', role: 'Role' },
  { name: 'Employee 12', role: 'Role' },
  { name: 'Employee 13', role: 'Role' },
  { name: 'Employee 14', role: 'Role' },
  { name: 'Employee 15', role: 'Role' },
  { name: 'Employee 16', role: 'Role' },
  { name: 'Employee 17', role: 'Role' },
  { name: 'Employee 18', role: 'Role' },
  { name: 'Employee 19', role: 'Role' },
  { name: 'Employee 20', role: 'Role' },
];
