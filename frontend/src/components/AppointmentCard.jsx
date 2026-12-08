const STATUS_COLORS = {
  booked: 'blue',
  'checked-in': 'teal',
  'in-consultation': 'orange',
  completed: 'green',
  cancelled: 'grey'
};

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'Invalid date';
  }
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date);
}

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const statusColor = STATUS_COLORS[status] || 'grey';

  return (
    <article className="appointment-card">
      <div className="appointment-card-top">
        <div>
          <p className="eyebrow">Appointment</p>
          <h3>{appointmentNo}</h3>
        </div>
        <span className={`status-pill status-${statusColor}`}>{status}</span>
      </div>
      <dl className="appointment-details">
        <div><dt>Doctor</dt><dd>{doctorName}</dd></div>
        <div><dt>Date</dt><dd>{formatDate(date)}</dd></div>
        <div><dt>Time</dt><dd>{timeSlot}</dd></div>
        <div>
          <dt>Visit type</dt>
          <dd>{visitType}{visitType === 'video' && <span className="video-tag">VIDEO</span>}</dd>
        </div>
        <div><dt>Fee</dt><dd>₹{fee}</dd></div>
      </dl>
      {status === 'booked' && (
        <button className="button button-outline cancel-button" type="button" onClick={() => onCancel(appointmentNo)}>
          Cancel
        </button>
      )}
    </article>
  );
}

export default AppointmentCard;
