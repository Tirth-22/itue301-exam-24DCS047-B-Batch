function DoctorPanel() {
  return (
    <section className="content-column">
      <div className="page-heading">
        <div><p className="eyebrow">Care team workspace</p><h1>Doctor panel</h1></div>
      </div>
      <div className="panel doctor-placeholder">
        <span className="placeholder-icon">+</span>
        <h2>Appointment status updates</h2>
        <p>Patient visit tools will appear here. You can move appointments through check-in, consultation, and completion.</p>
      </div>
    </section>
  );
}

export default DoctorPanel;
