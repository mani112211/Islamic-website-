import { Download, LocateFixed, Plus, Trash2, Upload, User } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { AsrSchool, CalculationMethodId, ProfileData, UserSettings } from '../types/islam';
import {
  CALCULATION_METHODS,
  CITY_PRESETS,
  DailyPrayerTimes,
  formatHourTo12h,
} from '../utils/prayerTimes';
import { getDeviceTimezoneOffsetHours } from '../utils/storage';

interface SettingsViewProps {
  profiles: Record<string, ProfileData>;
  activeProfile: ProfileData;
  prayerTimes: DailyPrayerTimes;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onSelectProfile: (profileId: string) => void;
  onCreateProfile: (name: string) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<boolean>;
  onResetProfile: () => void;
}

export function SettingsView({
  profiles,
  activeProfile,
  prayerTimes,
  onUpdateSettings,
  onSelectProfile,
  onCreateProfile,
  onExportBackup,
  onImportBackup,
  onResetProfile,
}: SettingsViewProps) {
  const [newProfileName, setNewProfileName] = useState('');
  const [geoStatus, setGeoStatus] = useState<string>('');
  const [backupStatus, setBackupStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const settings = activeProfile.settings;

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is not supported by your browser.');
      return;
    }
    setGeoStatus('Detecting your coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onUpdateSettings({
          location: {
            name: `My Location (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
            latitude: Number(pos.coords.latitude.toFixed(4)),
            longitude: Number(pos.coords.longitude.toFixed(4)),
            useDeviceTimezone: true,
            timezoneOffsetHours: getDeviceTimezoneOffsetHours(),
          },
        });
        setGeoStatus('Location updated using your device coordinates.');
      },
      () => {
        setGeoStatus('Location access was denied. Please choose a city below.');
      }
    );
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const ok = await onImportBackup(file);
      setBackupStatus(
        ok
          ? { ok: true, msg: 'Backup imported successfully.' }
          : { ok: false, msg: 'Invalid backup file. Please choose a valid Sakinah JSON export.' }
      );
      e.target.value = '';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
            Platform Settings & Prayer Times
          </h2>
          <p className="section-subtitle">
            Customize your city, prayer calculation method, display preferences, and data backups.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        {/* Location & Prayer Calculation */}
        <section className="card card-padded">
          <h3 className="section-title" style={{ marginBottom: '0.85rem' }}>
            Prayer Times Location & Method
          </h3>

          <div className="field-group">
            <label className="field-label" htmlFor="city-preset-select">
              Choose a City Preset
            </label>
            <select
              id="city-preset-select"
              className="input-control"
              value=""
              onChange={(e) => {
                const city = CITY_PRESETS.find((c) => `${c.name}, ${c.country}` === e.target.value);
                if (!city) return;
                onUpdateSettings({
                  calculationMethod: city.method,
                  location: {
                    name: `${city.name}, ${city.country}`,
                    latitude: city.latitude,
                    longitude: city.longitude,
                    useDeviceTimezone: false,
                    timezoneOffsetHours: city.timezoneOffsetHours,
                  },
                });
                setGeoStatus(`Switched to ${city.name}, ${city.country}.`);
              }}
            >
              <option value="" disabled>
                Current: {settings.location.name} (select to change)
              </option>
              {CITY_PRESETS.map((city) => {
                const label = `${city.name}, ${city.country}`;
                return (
                  <option key={label} value={label}>
                    {label}
                  </option>
                );
              })}
            </select>
          </div>

          <div style={{ marginBottom: '0.9rem' }}>
            <button type="button" className="btn-secondary" onClick={handleUseGPS}>
              <LocateFixed size={15} /> Use Device Location (GPS)
            </button>
            {geoStatus && (
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--emerald)' }}>
                {geoStatus}
              </p>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="calc-method-select">
              Calculation Method
            </label>
            <select
              id="calc-method-select"
              className="input-control"
              value={settings.calculationMethod}
              onChange={(e) =>
                onUpdateSettings({ calculationMethod: e.target.value as CalculationMethodId })
              }
            >
              {Object.values(CALCULATION_METHODS).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="asr-school-select">
              Asr Juristic School
            </label>
            <select
              id="asr-school-select"
              className="input-control"
              value={settings.asrSchool}
              onChange={(e) => onUpdateSettings({ asrSchool: e.target.value as AsrSchool })}
            >
              <option value="shafi">Standard (Shafi, Maliki, Hanbali)</option>
              <option value="hanafi">Hanafi (later Asr time)</option>
            </select>
          </div>

          <div
            style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'var(--bg-soft)',
              border: '1px solid var(--border)',
              fontSize: '0.82rem',
            }}
          >
            <strong>Today&apos;s Calculated Times ({settings.location.name}):</strong>
            <div style={{ marginTop: '0.35rem', color: 'var(--text-muted)' }}>
              Fajr {formatHourTo12h(prayerTimes.fajr)} · Sunrise{' '}
              {formatHourTo12h(prayerTimes.sunrise)} · Dhuhr {formatHourTo12h(prayerTimes.dhuhr)} ·
              Asr {formatHourTo12h(prayerTimes.asr)} · Maghrib{' '}
              {formatHourTo12h(prayerTimes.maghrib)} · Isha {formatHourTo12h(prayerTimes.isha)}
            </div>
          </div>
        </section>

        {/* Display & Profiles */}
        <section className="card card-padded">
          <h3 className="section-title" style={{ marginBottom: '0.85rem' }}>
            Display & Profiles
          </h3>

          <div className="compact-check-list" style={{ marginBottom: '1rem' }}>
            <button
              type="button"
              className={`compact-check-item ${settings.theme === 'dark' ? 'checked' : ''}`}
              onClick={() =>
                onUpdateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
              }
            >
              <span className="compact-item-text">
                <span className="compact-item-title">
                  <span>Theme Mode</span>
                  <span>{settings.theme === 'dark' ? 'Night (Dark)' : 'Parchment (Light)'}</span>
                </span>
                <span className="compact-item-sub">Switch between daylight and night reading</span>
              </span>
            </button>

            <button
              type="button"
              className={`compact-check-item ${settings.showTransliteration ? 'checked' : ''}`}
              onClick={() =>
                onUpdateSettings({ showTransliteration: !settings.showTransliteration })
              }
            >
              <span className="compact-item-text">
                <span className="compact-item-title">
                  <span>Show Dua Transliteration</span>
                  <span>{settings.showTransliteration ? 'On' : 'Off'}</span>
                </span>
                <span className="compact-item-sub">Helpful pronunciation guide below Arabic</span>
              </span>
            </button>

            <button
              type="button"
              className={`compact-check-item ${settings.showSunnahSection ? 'checked' : ''}`}
              onClick={() => onUpdateSettings({ showSunnahSection: !settings.showSunnahSection })}
            >
              <span className="compact-item-text">
                <span className="compact-item-title">
                  <span>Show Voluntary & Sunnah Prayers</span>
                  <span>{settings.showSunnahSection ? 'Visible' : 'Hidden'}</span>
                </span>
                <span className="compact-item-sub">Include Tahajjud, Duha, Witr & Rawatib</span>
              </span>
            </button>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="profile-switcher">
              Active Worship Log Profile
            </label>
            <select
              id="profile-switcher"
              className="input-control"
              value={activeProfile.id}
              onChange={(e) => onSelectProfile(e.target.value)}
            >
              {Object.values(profiles).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newProfileName.trim()) return;
              onCreateProfile(newProfileName.trim());
              setNewProfileName('');
            }}
            style={{ display: 'flex', gap: '0.5rem' }}
          >
            <input
              type="text"
              className="input-control"
              style={{ flex: 1 }}
              placeholder="New family/personal profile name..."
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
            />
            <button type="submit" className="btn-secondary">
              <User size={15} />
              <Plus size={14} /> Add
            </button>
          </form>
        </section>

        {/* Backup & Data */}
        <section className="card card-padded">
          <h3 className="section-title" style={{ marginBottom: '0.45rem' }}>
            Backup & Data Portability
          </h3>
          <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
            Your prayer checks, streaks, Qada logs, and favorite duas are automatically saved in
            your browser. Export a JSON backup anytime.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.65rem' }}>
            <button type="button" className="btn-primary" onClick={onExportBackup}>
              <Download size={15} /> Export Backup (.json)
            </button>

            <label className="btn-secondary" style={{ cursor: 'pointer' }}>
              <Upload size={15} /> Import Backup
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          {backupStatus && (
            <p
              style={{
                margin: '0 0 0.85rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: backupStatus.ok ? 'var(--emerald)' : 'var(--danger)',
              }}
            >
              {backupStatus.msg}
            </p>
          )}

          <div
            style={{
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Clear only the current profile&apos;s prayer history:
            </span>
            {!confirmReset ? (
              <button
                type="button"
                className="status-action-btn danger"
                onClick={() => setConfirmReset(true)}
              >
                <Trash2 size={13} style={{ marginRight: 4 }} />
                Reset Current Log
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ color: 'var(--danger)', borderColor: 'var(--danger-border)' }}
                  onClick={() => {
                    onResetProfile();
                    setConfirmReset(false);
                  }}
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
