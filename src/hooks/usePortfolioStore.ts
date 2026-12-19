import { useEffect, useState, useCallback } from 'react';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import { PortfolioData } from '../types';

const STORAGE_KEY = 'court_and_code_portfolio_v1';

function loadInitialPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      profile: { ...DEFAULT_PORTFOLIO.profile, ...parsed.profile },
      education: { ...DEFAULT_PORTFOLIO.education, ...parsed.education },
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO.projects,
      basketball: {
        ...DEFAULT_PORTFOLIO.basketball,
        ...parsed.basketball,
        gallery: Array.isArray(parsed.basketball?.gallery)
          ? parsed.basketball.gallery
          : DEFAULT_PORTFOLIO.basketball.gallery,
      },
      contact: { ...DEFAULT_PORTFOLIO.contact, ...parsed.contact },
      resume: { ...DEFAULT_PORTFOLIO.resume, ...parsed.resume },
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(loadInitialPortfolio);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage is nearly full. Remove a large photo or use smaller images so changes persist across reloads.'
      );
    }
  }, [data]);

  const updateData = useCallback((updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => updater(prev));
  }, []);

  const resetToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_PORTFOLIO);
    setStorageWarning(null);
  }, []);

  const downloadResume = useCallback(() => {
    if (!data.resume.dataUrl || !data.resume.fileName) {
      return false;
    }
    const link = document.createElement('a');
    link.href = data.resume.dataUrl;
    link.download = data.resume.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  }, [data.resume]);

  return {
    data,
    updateData,
    resetToDefault,
    downloadResume,
    storageWarning,
  };
}
