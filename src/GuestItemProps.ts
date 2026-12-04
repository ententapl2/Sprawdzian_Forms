import type Guest from "./Guest";

export default interface GuestItemProps {

    guest: Guest,
    onDelete: (guest: Guest) => void

}