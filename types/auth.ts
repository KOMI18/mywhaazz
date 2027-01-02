export interface LoginDTO {
    email: string;
    password: string;
    // module: string[]|undefined;
};
export interface RegisterDTO {
    name: string;
    email: string;
    password: string;
    module: string[]
    admin?: boolean;
};
export interface LoginResponse {
    message: string;
};


