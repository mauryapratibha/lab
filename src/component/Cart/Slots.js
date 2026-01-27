import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addMinutes, setHours, setMinutes, startOfDay, isAfter } from "date-fns";

export default function Slots() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [slots, setSlots] = useState([]);
  const [currentSlot, setCurrentSlot] = useState("");

  // Slot generation
  const generateSlots = (date) => {
    const startHour = 9;  // 9 AM
    const endHour = 18;   // 6 PM
    const interval = 30;  // 30 min
    const slotArray = [];

    let slotTime = setHours(setMinutes(startOfDay(date), 0), startHour);

    while (slotTime <= setHours(setMinutes(startOfDay(date), 0), endHour)) {
      slotArray.push(slotTime);
      slotTime = addMinutes(slotTime, interval);
    }

    // Filter past slots if today
    if (format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")) {
      return slotArray.filter((slot) => isAfter(slot, new Date()));
    }

    return slotArray;
  };

  useEffect(() => {
    const generatedSlots = generateSlots(selectedDate);
    setSlots(generatedSlots);

    // Current slot for today
    if (format(selectedDate, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")) {
      const now = new Date();
      const roundedMinutes = Math.ceil(now.getMinutes() / 30) * 30;
      const slot = setMinutes(setHours(startOfDay(now), now.getHours()), roundedMinutes);
      setCurrentSlot(isAfter(slot, now) ? format(slot, "HH:mm") : "");
    } else {
      setCurrentSlot("");
    }
  }, [selectedDate]);

  const handleUpdate = () => {
    const updatedSlots = generateSlots(selectedDate);
    setSlots(updatedSlots);
  };

  return (
    <div className="p-3 border rounded mb-4">
      <h5>Available Slots</h5>

      <div className="mb-3 d-flex align-items-center">
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          className="form-control"
        />
        <button className="btn btn-primary ms-2" onClick={handleUpdate}>
          Update Slots
        </button>
      </div>

      {currentSlot && (
        <div className="mb-2">
          <strong>Current Slot:</strong> {currentSlot}
        </div>
      )}

      <ul className="list-group">
        {slots.length === 0 && <li className="list-group-item">No slots available</li>}
        {slots.map((slot) => (
          <li key={slot} className="list-group-item">
            {format(slot, "HH:mm")}
          </li>
        ))}
      </ul>
    </div>
  );
}
