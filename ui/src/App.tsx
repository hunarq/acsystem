import { useEffect, useState, type FormEvent } from 'react';

interface Aircraft {
  id?: string | number;
  type: string;
  size: string;
  priority?: number;
}

const AIRCRAFT_TYPES = ['Emergency', 'VIP', 'Passenger', 'Cargo'];
const AIRCRAFT_SIZES = ['Large', 'Small'];

export default function App() {
  const [aircraftList, setAircraftList] = useState<Aircraft[]>([]);
  const [type, setType] = useState<string>('Emergency');
  const [size, setSize] = useState<string>('Large');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAircraft = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api');
      if (!response.ok) {
        throw new Error(`Failed to fetch aircraft (${response.status})`);
      }
      const data: Aircraft[] = await response.json();
      setAircraftList(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to backend API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAircraft();
  }, []);

  const handleEnqueue = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await fetch('/api', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type, size }),
      });
      if (!response.ok) {
        throw new Error(`Failed to add aircraft (${response.status})`);
      }
      await fetchAircraft();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error adding aircraft');
    }
  };

  const handleDequeue = async () => {
    setError(null);
    try {
      const response = await fetch('/api', {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to dequeue aircraft (${response.status})`);
      }
      await fetchAircraft();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error dequeuing aircraft');
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: '800px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Aircraft Priority Queue</h1>
          <p className="text-muted mb-0">Air Traffic Control Enqueue &amp; Dequeue System</p>
        </div>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchAircraft}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : 'Refresh Queue'}
        </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Enqueue Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-light fw-semibold">Add Aircraft to Queue</div>
        <div className="card-body">
          <form onSubmit={handleEnqueue} className="row g-3 align-items-end">
            <div className="col-md-5">
              <label htmlFor="aircraftType" className="form-label">
                Aircraft Type
              </label>
              <select
                id="aircraftType"
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                {AIRCRAFT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label htmlFor="aircraftSize" className="form-label">
                Aircraft Size
              </label>
              <select
                id="aircraftSize"
                className="form-select"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                {AIRCRAFT_SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3 d-grid">
              <button type="submit" className="btn btn-primary">
                Enqueue
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Priority Queue Table */}
      <div className="card shadow-sm">
        <div className="card-header bg-light d-flex justify-content-between align-items-center">
          <span className="fw-semibold">
            Current Queue ({aircraftList.length})
          </span>
          <button
            className="btn btn-danger btn-sm"
            onClick={handleDequeue}
            disabled={aircraftList.length === 0}
          >
            Dequeue Highest Priority
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col" style={{ width: '80px' }}>Order</th>
                <th scope="col">Type</th>
                <th scope="col">Size</th>
                <th scope="col">Priority Score</th>
              </tr>
            </thead>
            <tbody>
              {aircraftList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center text-muted py-4">
                    No aircraft currently in the queue.
                  </td>
                </tr>
              ) : (
                aircraftList.map((ac, index) => (
                  <tr key={ac.id ?? `${ac.type}-${ac.size}-${index}`}>
                    <td>
                      <span className={`badge ${index === 0 ? 'bg-danger' : 'bg-secondary'}`}>
                        #{index + 1}
                      </span>
                    </td>
                    <td className="fw-medium">{ac.type}</td>
                    <td>{ac.size}</td>
                    <td>{ac.priority ?? '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
