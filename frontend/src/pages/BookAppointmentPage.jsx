import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { apiRequest } from '../api.js';
import { calculatePayableFee } from '../utils/fees.js';

const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];

function BookAppointmentPage() {
  const { token } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [form, setForm] = useState({ doctorId: '', date: '', timeSlot: '', visitType: 'in-person' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/doctors')
      .then((result) => {
        if (active) setDoctors(result.data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoadingDoctors(false);
      });
    return () => { active = false; };
  }, []);

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor._id === form.doctorId),
    [doctors, form.doctorId]
  );
  const payableFee = calculatePayableFee(selectedDoctor?.consultationFee, form.visitType);
  const today = new Date().toISOString().slice(0, 10);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setConfirmation('');
    setSubmitting(true);
    try {
      const result = await apiRequest('/appointments', {
        method: 'POST',
        token,
        body: JSON.stringify(form)
      });
      setConfirmation(`Appointment booked: ${result.data.appointmentNo}`);
      setForm({ doctorId: '', date: '', timeSlot: '', visitType: 'in-person' });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="content-column">
      <div className="page-heading">
        <div><p className="eyebrow">Find the right care</p><h1>Book an appointment</h1></div>
        <span className="heading-note">A few details, then you’re all set.</span>
      </div>
      <div className="panel booking-panel">
        {loadingDoctors ? <p className="notice">Loading doctors…</p> : (
          <form className="form-stack" onSubmit={submit}>
            <label>Choose a doctor
              <select name="doctorId" value={form.doctorId} onChange={updateField} required>
                <option value="">Select specialist</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id} disabled={!doctor.isAvailable}>
                    {doctor.name} · {doctor.specialization}{doctor.isAvailable ? '' : ' (unavailable)'}
                  </option>
                ))}
              </select>
            </label>
            <div className="form-row">
              <label>Date<input name="date" type="date" min={today} value={form.date} onChange={updateField} required /></label>
              <label>Time slot
                <select name="timeSlot" value={form.timeSlot} onChange={updateField} required>
                  <option value="">Select a time</option>
                  {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                </select>
              </label>
            </div>
            <fieldset className="visit-options">
              <legend>Visit type</legend>
              <label className="radio-option"><input type="radio" name="visitType" value="in-person" checked={form.visitType === 'in-person'} onChange={updateField} /> In person</label>
              <label className="radio-option"><input type="radio" name="visitType" value="video" checked={form.visitType === 'video'} onChange={updateField} /> Video consultation <span className="discount-label">20% off</span></label>
            </fieldset>
            <div className="fee-summary"><span>Payable fee</span><strong>₹{payableFee}</strong></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {confirmation && <p className="form-success" role="status">{confirmation}</p>}
            <button className="button button-primary" type="submit" disabled={submitting || !selectedDoctor}>
              {submitting ? 'Booking…' : 'Confirm appointment'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default BookAppointmentPage;
