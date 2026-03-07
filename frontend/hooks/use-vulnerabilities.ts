import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Vulnerability } from '@/types';

export function useVulnerabilities() {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getVulnerabilities().then(setVulnerabilities).finally(() => setLoading(false));
  }, []);

  return { vulnerabilities, loading };
}