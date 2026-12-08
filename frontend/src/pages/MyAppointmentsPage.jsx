import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard.jsx';
import { apiRequest } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const STATUSES = ['booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'];

function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  useEffect(() => {
    let active = true;
    async function loadAppointments() {
      setLoading(true);
      setError('');
      try {
        const result = await apiRequest('/appointments/my', { token });
        if (active) setAppointments(result.data);
      } catch (requestError) {
        if (requestError.status === 401) {
          logout();
          navigate('/login', { replace: true });
          return;
        }
        if (active) setError('Unable to load your appointments. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadAppointments();
    return () => { active = false; };
  }, [token, logout, navigate]);

  const filteredAppointments = useMemo(
    () => appointments.filter((appointment) =>
      (statusFilter === 'All' || appointment.status === statusFilter) &&
      (typeFilter === 'All' || appointment.visitType === typeFilter)
    ),
    [appointments, statusFilter, typeFilter]
  );

  async function cancelAppointment(appointmentNo) {
    const appointment = appointments.find((item) => item.appointmentNo === appointmentNo);
    if (!appointment) return;
    setError('');
    try {
      const result = await apiRequest(`/appointments/${appointment._id}/cancel`, {
        method: 'PATCH',
        token
      });
      setAppointments((current) => current.map((item) =>
        item._id === result.data._id ? result.data : item
      ));
    } catch (requestError) {
      if (requestError.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      setError(requestError.message);
    }
  }

  return (
    <section className="content-column">
      <div className="page-heading">
        <div><p className="eyebrow">Your care, all in one place</p><h1>My appointments</h1></div>
        <Link className="button button-primary button-small" to="/book">+ Book a visit</Link>
      </div>
      <div className="filter-bar">
        <label>Status
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option>All</option>
            {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </label>
        <label>Visit type
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
            <option>All</option><option value="in-person">in-person</option><option value="video">video</option>
          </select>
        </label>
        <span className="results-count">{filteredAppointments.length} visits</span>
      </div>
      {loading && <p className="notice">Loading your appointments…</p>}
      {!loading && error && <p className="form-error" role="alert">{error}</p>}
      {!loading && !error && filteredAppointments.length === 0 && (
        <div className="empty-state"><span className="empty-icon">✳</span><h2>No appointments found</h2><p>Try changing your filters or book your first visit.</p><Link to="/book">Find a doctor</Link></div>
      )}
      {!loading && !error && filteredAppointments.length > 0 && (
        <div className="appointment-grid">
          {filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment._id}
              appointmentNo={appointment.appointmentNo}
              doctorName={appointment.doctorId?.name || 'Doctor'}
              date={appointment.date}
              timeSlot={appointment.timeSlot}
              visitType={appointment.visitType}
              status={appointment.status}
              fee={appointment.fee}
              onCancel={cancelAppointment}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MyAppointmentsPage;
