
export interface Student {
    id: number;
    name: string;
    nationalId: string;
    birthDate: string;
}

export interface AlertInfo {
    type: 'success' | 'error' | 'info';
    message: string;
}
