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
};
export interface LoginResponse {
    message: string;
};


