import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Submission {
    serviceType: string;
    name: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getSubmissions(): Promise<Array<Submission>>;
    submit(name: string, phone: string, serviceType: string, message: string): Promise<void>;
}
