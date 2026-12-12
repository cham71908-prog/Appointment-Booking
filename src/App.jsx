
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

  const handleEdit = (item) => {
    setEditId(item.id);

    nameRef.current.value = item.name;
    serviceRef.current.value = item.service;
    hourRef.current.value = item.hour;
    dateRef.current.value = item.day;
  };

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

  const handleCancelEdit = () => {
    setEditId(null);
    handleReset();
  };

  return (
    <div className="min-h-screen bg-[#080F20] p-6">

      <h1 className="mx-auto mb-7 w-fit rounded-xl bg-[#D9F75B] px-18 py-5 text-center text-3xl font-bold text-[#080F20] shadow-lg shadow-[#D9F75B]/10">
        Appointment Booking
      </h1>

      <div className="mx-auto mt-6 max-w-xl rounded-2xl border-2 border-blue-400/20 bg-[#101E38] p-6 shadow-lg shadow-black/30">

        <label className="mb-2 block text-sm font-semibold text-blue-100">
          Your Name
        </label>

        <input
          ref={nameRef}
          type="text"
          placeholder="Enter your name"
          className="mb-3 w-full rounded-xl border border-blue-300/20 bg-[#080F20] px-4 py-3 text-white placeholder:text-blue-100/40 outline-none transition-all duration-300 focus:border-[#D9F75B] focus:bg-[#101E38] focus:ring-4 focus:ring-[#D9F75B]/10"
        />

        <label className="mb-2 block text-sm font-semibold text-blue-100">
          Select Service
        </label>

        <select
          ref={serviceRef}
          className="mb-3 w-full rounded-xl border border-blue-300/20 bg-[#080F20] px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#D9F75B] focus:bg-[#101E38] focus:ring-4 focus:ring-[#D9F75B]/10"
        >
          <option value="Cardiology">CARDIOLOGY</option>
          <option value="Dentistry">Dentistry</option>
          <option value="Dermatology">Dermatology</option>
        </select>

        <label className="mb-2 block text-sm font-semibold text-blue-100">
          Appointment Hour
        </label>

        <input
          className="mb-3 w-full rounded-xl border border-blue-300/20 bg-[#080F20] px-4 py-3 text-white placeholder:text-blue-100/40 outline-none transition-all duration-300 focus:border-[#D9F75B] focus:ring-4 focus:ring-[#D9F75B]/10"
          ref={hourRef}
          type="time"
        />

        <label className="mb-2 block text-sm font-semibold text-blue-100">
          Appointment Date
        </label>

        <input
          className="mb-3 w-full rounded-xl border border-blue-300/20 bg-[#080F20] px-4 py-3 text-white outline-none transition-all focus:border-[#D9F75B] focus:bg-[#101E38] focus:ring-4 focus:ring-[#D9F75B]/10"
          ref={dateRef}
          type="date"
        />

        <button
          className="mt-5 w-full rounded-xl bg-[#D9F75B] px-4 py-2 font-bold text-[#080F20] shadow-lg shadow-[#D9F75B]/10 transition-all duration-300 hover:bg-[#E8FF83]"
          onClick={handleClick}
        >
          {editId === null ? "Book Appointment" : "Update Appointment"}
        </button>

        {editId !== null && (
          <button
            onClick={handleCancelEdit}
            className="mt-3 w-full rounded-xl border border-blue-300/20 bg-[#080F20] px-4 py-2 font-bold text-blue-100 transition-all duration-300 hover:bg-blue-400/10"
          >
            Cancel Edit
          </button>
        )}

      </div>

      <div className="mx-auto mt-8 max-w-xl">

        <h2 className="mb-4 text-2xl font-bold text-white">
          Your Appointments
        </h2>

        {appointment.map((item) => (
          <div
            key={item.id}
            className="mb-4 rounded-2xl border-2 border-blue-300/15 bg-[#101E38] p-5 shadow-md shadow-black/20"
          >

            <p className="mx-auto mb-2 w-fit rounded-xl border border-[#D9F75B]/30 bg-[#D9F75B]/10 px-3 py-1 text-center text-lg font-bold text-[#D9F75B]">
              {item.name}
            </p>

            <p className="mb-1 text-sm text-blue-100/70">
              Service: <span className="font-semibold text-white">{item.service}</span>
            </p>

            <p className="mb-1 text-sm text-blue-100/70">
              Hour: <span className="font-semibold text-white">{item.hour}</span>
            </p>

            <p className="text-sm text-blue-100/70">
              Date: <span className="font-semibold text-white">{item.day}</span>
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
              className="ml-2 mt-4 rounded-lg border border-[#D9F75B]/30 bg-[#D9F75B]/10 px-4 py-2 text-sm font-semibold text-[#D9F75B] transition-all duration-300 hover:bg-[#D9F75B] hover:text-[#080F20]"
            >
              Edit
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}
