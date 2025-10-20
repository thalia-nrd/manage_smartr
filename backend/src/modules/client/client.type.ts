export type CreateClientPayload = {
    email: string;
    password: string;
    name: string;
    address?: string;
    phoneNumber?: string;
    companyName?: string;
    role: string;
}

export type CreateClientResponse = {
    id: string;
    email: string;
    name: string;
    phoneNumber?: string;
    address?: string;
    companyName?: string;
    role: string;
}