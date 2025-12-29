export type Role = "admin" | "user";

export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  password: string;
  role: Role;
};

export type CriterionType = "benefit" | "cost";

export type Criterion = {
  id: string;
  code: string;
  name: string;
  type: CriterionType;
  weight: number;
};

export type Alternative = {
  id: string;
  code: string;
  name: string;
  skinType: string;
};

export type Score = {
  altId: string;
  critId: string;
  value: number;
};
