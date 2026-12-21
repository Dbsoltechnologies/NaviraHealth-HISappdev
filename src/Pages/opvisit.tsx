interface OpVisitProps {
  onBack?: () => void
}

export default function OpVisit({ onBack }: OpVisitProps) {
  return (
    <div className="opvisit-page">
      <style>{styles}</style>
      <header className="opvisit-header">
        <div>
          <p className="opvisit-eyebrow">FRONT DESK</p>
          <h1 className="opvisit-title">OP Visit</h1>
        </div>
        {onBack && (
          <button type="button" className="opvisit-back" onClick={onBack}>
            Back to dashboard
          </button>
        )}
      </header>
      <section className="opvisit-card">
        <p className="opvisit-empty">No OP visits recorded yet.</p>
      </section>
    </div>
  )
}

const styles = `
.opvisit-page {
  min-height: 100vh;
  background: #f3f6fb;
  color: #0f172a;
  padding: 28px 24px 40px;
  box-sizing: border-box;
}
.opvisit-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.opvisit-eyebrow {
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #0f766e;
}
.opvisit-title {
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.02em;
}
.opvisit-back {
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #475569;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 14px;
  border-radius: 9px;
  cursor: pointer;
}
.opvisit-back:hover {
  background: #f8fafc;
}
.opvisit-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
}
.opvisit-empty {
  margin: 0;
  color: #94a3b8;
  font-size: 13px;
  text-align: center;
}
`
