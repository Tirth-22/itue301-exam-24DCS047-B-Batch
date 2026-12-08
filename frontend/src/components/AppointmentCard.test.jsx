import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import AppointmentCard from './AppointmentCard.jsx';

describe('AppointmentCard', () => {
  it('renders appointment details, a mapped status badge, video tag, and cancel action', () => {
    const markup = renderToStaticMarkup(
      <AppointmentCard
        appointmentNo="MS1234"
        doctorName="Dr. Asha Mehta"
        date="2026-12-09T00:00:00.000Z"
        timeSlot="09:30"
        visitType="video"
        status="booked"
        fee={560}
        onCancel={() => {}}
      />
    );

    expect(markup).toContain('MS1234');
    expect(markup).toContain('Dr. Asha Mehta');
    expect(markup).toContain('09/12/2026');
    expect(markup).toContain('09:30');
    expect(markup).toContain('VIDEO');
    expect(markup).toContain('₹560');
    expect(markup).toContain('status-blue');
    expect(markup).toContain('>Cancel</button>');
  });

  it('does not show a video tag or cancel button for a completed in-person visit', () => {
    const markup = renderToStaticMarkup(
      <AppointmentCard
        appointmentNo="MS5678"
        doctorName="Dr. Rohan Shah"
        date="2026-12-09T00:00:00.000Z"
        timeSlot="10:00"
        visitType="in-person"
        status="completed"
        fee={500}
        onCancel={() => {}}
      />
    );

    expect(markup).not.toContain('VIDEO');
    expect(markup).not.toContain('>Cancel</button>');
    expect(markup).toContain('status-green');
  });
});
