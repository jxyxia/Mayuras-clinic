import { useState, useEffect } from 'react';
import { CLINIC_HOURS } from '../config/clinicData';
import { getClinicStatusText } from './clinicHours';

export function useClinicStatus(): string {
  const [statusText, setStatusText] = useState<string>(() =>
    getClinicStatusText(CLINIC_HOURS)
  );

  useEffect(() => {
    const updateStatus = () => {
      setStatusText(getClinicStatusText(CLINIC_HOURS));
    };

    updateStatus();
    const intervalId = window.setInterval(updateStatus, 60000);
    return () => window.clearInterval(intervalId);
  }, []);

  return statusText;
}
