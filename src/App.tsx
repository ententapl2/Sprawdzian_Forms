/* eslint-disable @typescript-eslint/no-unused-vars */
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import type Guest from './Guest';
import { useState } from 'react';
import type GuestForm from './GuestForm';
import type { GuestFormErrors } from './GuestForm';
import type GuestItemProps from './GuestItemProps';

function validateEmail(email: string) {
  return email?.trim().length >= 3 && email?.includes('@');
}

function validatePhone(phone: string) {
  phone = phone.replaceAll(" ", "");
  return phone.length === 12 || (phone.length === 9 && !phone.startsWith('+48')) ;
}

function validateForm(guest: Guest) {
  const errors: GuestFormErrors = new Set();
  
  const name = guest.name.split(' ');

  const isNameValid = guest.name?.trim()?.length >= 3
   && name.length >= 2
   && name[0]?.at(0)?.toUpperCase() === name[0]?.at(0) 
   && name[1]?.at(0)?.toUpperCase() === name[1]?.at(0);
  const isEmailValid = validateEmail(guest.email)
  const isPhoneValid = validatePhone(guest.phone)
  const isTicketValid = guest.ticketType?.trim()?.length > 0 && guest.ticketType !== emptyTicketType;


  if (!isNameValid) errors.add('name');
  if (!isEmailValid) errors.add('email');
  if (!isPhoneValid) errors.add('phone');
  if (!isTicketValid) errors.add('ticketType');

  return errors;


}


const initialGuests:Guest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

const LIMIT = 10;
const allTicketType = 'Wszystkie';
const emptyTicketType = '--- Wybierz ---';
const ticketTypes: string[] = ['standard', 'student', 'vip', 'premium', 'speaker']

function GuestItem(props: GuestItemProps) {
  const initials = props.guest.name.split(' ');

  return <>
    <article className="list-group-item px-0 py-3">

    <div className="d-flex align-items-center gap-3">

      <div className="guest-avatar">
        {initials[0]?.at(0)}{initials[1]?.at(0)}
      </div>

      <div className="flex-grow-1">
        <div className="fw-semibold">
          {props.guest.name}
        </div>
        <div className="small text-secondary">
          {props.guest.email}
        </div>
        <div className="small text-secondary">
          {props.guest.phone}
        </div>
      </div>

      <div className="text-end">
        <span className="badge bg-primary">
          {props.guest.ticketType}
        </span>
        <div className="mt-2">
          <button
            onClick={() => props.onDelete(props.guest)}
            className="btn btn-sm btn-outline-danger"
            type="button"
          >
            Usuń
          </button>
        </div>
      </div>

    </div>

  </article>
  </>;
}

function GuestFormComponent(props: GuestForm) {

  const [form, setForm] = useState(props.guest);

  return <>
  
    <section className="card shadow-sm p-4">
      <h2 className="h5 fw-bold mb-3">
        Dodaj uczestnika
      </h2>

      
      <form onSubmit={(e) => {
        e.preventDefault();
        props.onAdd(form);
      }}>

        <div className="mb-3">
          <label htmlFor='name' className="form-label">
            Imię i nazwisko
          </label>
          <input
            id="name"
            type="text"
            className={`form-select ${props.errors.has('name') ? 'is-invalid' : ''}`}
            placeholder="Jan Kowalski"
            value={form.name}
            onChange={(e) => setForm(prev => ({...prev, name: e.target.value}))}

          />
          { props.errors.has('name') && <div className="invalid-feedback">
            Podaj poprawne imię i nazwisko.
          </div> }
        </div>

        <div className="mb-3">
          <label htmlFor='email' className="form-label">
            Adres e-mail
          </label>
          <input
            id="email"
            type="email"
            className={`form-select ${props.errors.has('email') ? 'is-invalid' : ''}`}
            placeholder="nazwa@adres.pl"
            value={form.email}
            onChange={(e) => setForm(prev => ({...prev, email: e.target.value}))}
          />
          { props.errors.has('email') && <div className="invalid-feedback">
            Podaj poprawny adres e-mail
          </div> }
        </div>

        <div className="mb-3">
          <label htmlFor='phoneNo' className="form-label">
            Numer telefonu
          </label>
          <input
            id="phoneNo"
            type="tel"
            className={`form-select ${props.errors.has('phone') ? 'is-invalid' : ''}`}
            placeholder="+48123456789"
            value={form.phone}
            onChange={(e) => setForm(prev => ({
              ...prev, 
              phone: e.target.value
            }))}
          />
          { props.errors.has('phone') && <div className="invalid-feedback">
            Podaj poprawny numer telefonu
          </div> }
        </div>

        <div className="mb-3">
          <label htmlFor='ticketType' className="form-label">
            Rodzaj biletu
          </label>
          <select
            onChange={(e) => {setForm(prev => ({...prev, ticketType: e.target.value}))}}
            defaultValue={emptyTicketType}
            id="ticketType"
            className={`form-select ${props.errors.has('ticketType') ? 'is-invalid' : ''}`}
            >
              <option value={emptyTicketType}>{emptyTicketType}</option>
              {ticketTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>

            { props.errors.has('ticketType') && <div className="invalid-feedback">
            Wybierz rodzaj biletu
          </div> }
        </div>


        {/* TODO: Registration form */}

        <button
          type="submit"
          className="btn btn-primary w-100"
        >
          Dodaj uczestnika
        </button>

      </form>
      
    </section>
  </>;
}


function App() {

  function handleOnAdd(guest: Guest) {
    const errors: GuestFormErrors = validateForm(guest);

    if (errors.size !== 0) {
      setForm(prev => ({
        ...prev,
        errors: errors
      }));
    } else {
      const id = new Date().getTime();
      setGuests(prev => [...prev, {...guest, id, phone: (!guest.phone.startsWith('+48') ? '+48' + guest.phone : guest.phone)}]);
      setForm(prev => ({
        ...prev, 
        guest: ({id: -1, name: '', email: '', phone: '', ticketType: emptyTicketType} as Guest ) , 
        errors: errors
      }
      ));
    }

  }

  function handleOnDelete(guest: Guest) {
    setGuests(prev => prev.filter(g => g.id !== guest.id));
  }


  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState(allTicketType);
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [form, setForm] = useState<GuestForm>({
    guest: {id: -1, name: '', email: '', phone: '', ticketType: emptyTicketType} as Guest, 
    onAdd: handleOnAdd, 
    errors: new Set(), 
  })


  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {LIMIT - guests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                {guests.length < LIMIT ? 
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
                :
                <span className="badge bg-danger fs-6">
                  Przepraszamy, wszystkie miejsca już zajęte
                </span>
                }
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            {guests.length < LIMIT && <GuestFormComponent {...form} /> }
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select" onChange={(e) => setSelectedType(e.target.value)}>
                    <option value={allTicketType}>{allTicketType}</option>
                    {ticketTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

              </div>


              {/* <!-- GUEST ITEMS --> */}

              {guests.length !== 0 ? 

              <div className="list-group list-group-flush">
                {guests
                .filter(g => g.name.toLowerCase().includes(search.toLowerCase()) && (g.ticketType === selectedType || selectedType == allTicketType))
                .map(g => <GuestItem key={g.id} guest={g} onDelete={handleOnDelete} />)}
              </div>

              :

              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

              }

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
