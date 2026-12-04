export default interface Guest {

    id: number,
    name: string,
    email: string,
    phone: string,
    ticketType: string,
    onDelete?: (guest: Guest) => void
}