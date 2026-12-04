import type Guest from "./Guest";

export default interface GuestForm {

    guest: Guest,
    onAdd: (guest: Guest) => void,
    errors: GuestFormErrors
}

export type GuestFormErrors = Set<keyof Guest>;