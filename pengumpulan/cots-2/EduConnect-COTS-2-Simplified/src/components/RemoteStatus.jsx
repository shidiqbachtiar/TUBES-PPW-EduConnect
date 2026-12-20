export default function RemoteStatus({ resource }) {
  const { data, error, notice, refresh } = resource;
  return (
    <>
      {!data && !error && <p role="status">Memuat data…</p>}
      {error && (
        <div role="alert" className="form-error">
          <p>{error}</p>
          <button className="small-button" onClick={refresh}>Coba lagi</button>
        </div>
      )}
      {notice && (
        <p role={notice.failed ? "alert" : "status"} className={notice.failed ? "form-error" : "success-message"}>
          {notice.message}
        </p>
      )}
    </>
  );
}
