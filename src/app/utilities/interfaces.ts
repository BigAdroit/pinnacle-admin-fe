export interface ICohort {
    id : string,
    name : string,
    description : string,
    isActive : string
}

export interface ICreateCohort {
    name : string,
    description : string,
}

export interface IUpdateCohort {
    id : string,
    name : string,
    description : string,
}

export interface IActionPayload {
    id : string
}

export interface ICourse {
  id: string;
  courseName: string;
  description: string;
  isDeleted: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  modules: any[] | null;
}

export interface Module {
  id: string;
  moduleName: string;
  description: string;
  isDeleted: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  // Add other properties as your API evolves
}