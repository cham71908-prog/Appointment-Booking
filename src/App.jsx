
import { useReducer, useRef, useState } from "react";

const initialState = [];

const reducer = (state, action) => {
  switch (action.type) {
    case "CREATE":
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          name: action.payload.name,
          service: action.payload.service,
          hour: action.payload.hour,
          day: action.payload.day
        }
      ];

    case "DELETE":
      return state.filter((item) => item.id !== action.payload);

    case "UPDATE":
      return state.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              name: action.payload.name,
              service: action.payload.service,
              hour: action.payload.hour,
              day: action.payload.day
            }
          : item
      );

    default:
      return state;
  }
};

export default function App() {
  const [appointment, dispatch] = useReducer(reducer, initialState);
  const [editId, setEditId] = useState(null);

  const nameRef = useRef(null);
  const serviceRef = useRef(null);
  const hourRef = useRef(null);
  const dateRef = useRef(null);

  const handleReset = () => {
    nameRef.current.value = "";
    serviceRef.current.value = "Cardiology";
    hourRef.current.value = "";
    dateRef.current.value = "";
  };

  // Edit: Load old appointment data into the form
  const handleEdit = (item) => {
    setEditId(item.id);

    nameRef.current.value = item.name;
    serviceRef.current.value = item.service;
    hourRef.current.value = item.hour;
    dateRef.current.value = item.day;
  };

  // Create or Update
  const handleClick = () => {
    const name = nameRef.current.value;
    const service = serviceRef.current.value;
    const hour = hourRef.current.value;
    const day = dateRef.current.value;

    if (!name || !service || !hour || !day) {
      alert("Please fill in all fields");
      return;
    }

    if (editId === null) {
      dispatch({
        type: "CREATE",
        payload: {
          name,
          service,
          hour,
          day
        }
      });
    } else {
      dispatch({
        type: "UPDATE",
        payload: {
          id: editId,
          name,
          service,
          hour,
          day
        }
      });

      setEditId(null);
    }

    handleReset();
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditId(null);
    handleReset();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <h1 className="w-fit mx-auto text-3xl font-bold text-slate-800 text-center mb-7 bg-sky-500 rounded-xl py-5 px-18 shadow-lg shadow-sky-200">
        Appointment Booking
      </h1>

      <div className="mt-6 mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg">

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Your Name
        </label>

        <input
          ref={nameRef}
          type="text"
          placeholder="Enter your name"
          className="mb-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Select Service
        </label>

        <select
          ref={serviceRef}
          className="mb-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        >
          <option value="Cardiology">CARDIOLOGY</option>
          <option value="Dentistry">Dentistry</option>
          <option value="Dermatology">Dermatology</option>
        </select>

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Appointment Hour
        </label>

        <input
          className="mb-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          ref={hourRef}
          type="time"
        />

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Appointment Date
        </label>

        <input
          className="mb-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          ref={dateRef}
          type="date"
        />

        <button
          className="w-full bg-green-300 rounded-xl px-4 py-2 mt-5 font-bold transition-all duration-300 shadow-lg shadow-green-200 hover:bg-green-500"
          onClick={handleClick}
        >
          {editId === null ? "Book Appointment" : "Update Appointment"}
        </button>

        {editId !== null && (
          <button
            onClick={handleCancelEdit}
            className="w-full mt-3 rounded-xl bg-slate-300 px-4 py-2 font-bold text-slate-700 transition-all duration-300 hover:bg-slate-400"
          >
            Cancel Edit
          </button>
        )}

      </div>

      <div className="mt-8 mx-auto max-w-xl">

        <h2 className="mb-4 text-2xl font-bold text-slate-800">
          Your Appointments
        </h2>

        {appointment.map((item) => (
          <div
            key={item.id}
            className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-md"
          >

            <p className="mb-2 text-lg font-bold text-slate-900 text-center bg-yellow-200 rounded-xl border border-yellow-400 w-fit mx-auto px-3 py-1">
              {item.name}
            </p>

            <p className="mb-1 text-sm text-slate-600">
              Service: {item.service}
            </p>

            <p className="mb-1 text-sm text-slate-600">
              Hour: {item.hour}
            </p>

            <p className="text-sm text-slate-600">
              Date: {item.day}
            </p>

            <button
              onClick={() =>
                dispatch({
                  type: "DELETE",
                  payload: item.id
                })
              }
              className="mt-4 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-600"
            >
              Delete
            </button>

            <button
              onClick={() => handleEdit(item)}
              className="mt-4 ml-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-600"
            >
              Edit
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}
