"use client";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import fixture from "../mocks/finance.json";

type Register = { id: string; name: string; row_count: number };
type Report = typeof fixture.report;
type State = { files: Register[]; report: Report | null };
const api = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
const month = (value: string) => new Intl.DateTimeFormat("ru", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value + "-01T00:00:00Z"));
const amount = (value: string) => {
  const [whole, fraction = "00"] = value.split(".");
  return new Intl.NumberFormat("ru-RU").format(BigInt(whole)) + "," + fraction.padEnd(2, "0");
};

// Display-only count-up; the final frame always shows the exact backend string.
function CountUp({value}: {value: string}) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const target = Number(value);
    if (!Number.isFinite(target) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(value); return; }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(t < 1 ? (target * eased).toFixed(2) : value);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{amount(shown)}</>;
}

async function checked(response: Response) {
  if (response.ok) return response;
  const body = await response.json().catch(() => null);
  throw new Error(body?.error?.message || "Сервер не смог выполнить запрос.");
}

const MONTHS = ["январ", "феврал", "март", "апрел", "ма", "июн", "июл", "август", "сентябр", "октябр", "ноябр", "декабр"];
// Turns a typed request like "Собери отчёт за ноябрь 2026" into YYYY-MM; defaults to the demo month.
export function monthFromText(text: string) {
  const iso = text.match(/(20\d{2})-(0[1-9]|1[0-2])/);
  if (iso) return iso[1] + "-" + iso[2];
  const lower = text.toLowerCase();
  const year = lower.match(/20\d{2}/)?.[0] || "2026";
  const index = MONTHS.findIndex((stem, i) => i === 4 ? /ма[йяе]/.test(lower) : lower.includes(stem));
  return year + "-" + String((index < 0 ? 10 : index) + 1).padStart(2, "0");
}

export default function Workspace({mock, paused = false, command}: {mock: boolean; paused?: boolean; command?: {text: string; id: number}}) {
  const [state, setState] = useState<State>(mock ? {files: fixture.files, report: null} : {files: [], report: null});
  const [selected, setSelected] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [connected, setConnected] = useState<boolean | null>(mock ? true : null);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const uploading = useRef(false);
  const revision = useRef(0);

  useEffect(() => {
    if (mock || paused) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    let controller: AbortController | undefined;
    async function poll() {
      const current = revision.current;
      if (!uploading.current) {
        controller = new AbortController();
        try {
          const response = await checked(await fetch(api + "/api/state", {
            cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(3000)]),
          }));
          const next: State = await response.json();
          if (active && current === revision.current) {
            setState(next);
            setConnected(true);
          }
        } catch {
          if (active && current === revision.current) setConnected(false);
        }
      }
      if (active) timer = setTimeout(poll, 600);
    }
    void poll();
    return () => { active = false; clearTimeout(timer); controller?.abort(); };
  }, [mock, paused]);

  async function upload(event: FormEvent) {
    event.preventDefault();
    if (!selected.length || uploading.current) return;
    if (selected.some(file => !file.name.toLowerCase().endsWith(".csv"))) {
      setError("Выберите файлы CSV."); return;
    }
    uploading.current = true;
    revision.current++;
    setBusy(true);
    setError("");
    try {
      if (mock) {
        setState({files: selected.map((file, i) => ({id: String(i), name: file.name, row_count: fixture.files[i % fixture.files.length].row_count})), report: null});
      } else {
        const body = new FormData();
        selected.forEach(file => body.append("files", file));
        const response = await checked(await fetch(api + "/api/batch", {method: "POST", body, signal: AbortSignal.timeout(15000)}));
        setState(await response.json());
        setConnected(true);
      }
      setSelected([]);
      if (input.current) input.current.value = "";
    } catch (reason) {
      setError(reason instanceof TypeError ? "Сервер недоступен. Проверьте подключение и повторите загрузку." :
        reason instanceof Error ? reason.message : "Загрузка не удалась.");
    } finally { uploading.current = false; setBusy(false); }
  }

  useEffect(() => {
    if (!command) return;
    const month = monthFromText(command.text);
    const approved_only = !/черновик/i.test(command.text) || /без черновик|исключ/i.test(command.text);
    setError("");
    if (mock) { setState(previous => ({...previous, report: fixture.report})); return; }
    fetch(api + "/api/report", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({month, approved_only}), signal: AbortSignal.timeout(10000)})
      .then(checked).then(response => response.json()).then(report => setState(previous => ({...previous, report})))
      .catch(reason => setError(reason instanceof TypeError ? "Сервер недоступен. Проверьте подключение." : reason instanceof Error ? reason.message : "Не удалось собрать отчёт."));
  }, [command, mock]);

  async function download() {
    setError("");
    try {
      let blob: Blob;
      if (mock) {
        const csv = ["department,category,total,currency", ...fixture.report.groups.map(group => [group.department, group.category, group.total, fixture.report.currency].join(","))].join("\r\n");
        blob = new Blob([csv], {type: "text/csv;charset=utf-8"});
      } else {
        blob = await (await checked(await fetch(api + "/api/report.csv", {cache: "no-store", signal: AbortSignal.timeout(10000)}))).blob();
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "expenses-" + (state.report?.month || "report") + ".csv";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (reason) {
      setError(reason instanceof TypeError ? "Не удалось связаться с сервером для скачивания." :
        reason instanceof Error ? reason.message : "Не удалось скачать отчёт.");
    }
  }

  const report = state.report;
  const statusTone = mock || connected ? "ok" : connected === null ? "wait" : "off";
  return <main>
    <header className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Голосовой помощник · Финансы</p>
        <h1>Отчёт по расходам</h1>
        <p className="lead">Загрузите реестры и попросите VoiceOS собрать отчёт за месяц.</p>
      </div>
      <span className={"status status-" + statusTone} role="status"><i aria-hidden="true" />{mock ? "Тестовые данные" : connected === null ? "Подключаемся…" : connected ? "API подключён" : "Нет связи с API"}</span>
    </header>
    <div className="workspace">
      <section className="panel" aria-labelledby="registers">
        <h2 id="registers"><span className="step">1</span>Реестры расходов</h2>
        <form onSubmit={upload}>
          <label htmlFor="files" className="drop">
            <span className="drop-icon" aria-hidden="true">CSV</span>
            <span className="drop-text"><strong>Выберите CSV-файлы</strong>
              <small>{selected.length ? "Выбрано файлов: " + selected.length : "Можно выбрать несколько реестров сразу"}</small></span>
          </label>
          <input ref={input} id="files" className="file-input" type="file" accept=".csv,text/csv" multiple disabled={busy} onChange={event => {
            setSelected(Array.from(event.target.files || [])); setError("");
          }} />
          <button type="submit" disabled={!selected.length || busy}>{busy ? "Загрузка…" : "Загрузить реестры"}</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
        {state.files.length ? <ul className="files" aria-label="Загруженные реестры">
          {state.files.map((file, i) => <li key={file.id} style={{"--i": i} as CSSProperties}><span className="file-badge" aria-hidden="true">CSV</span><strong>{file.name}</strong><span>Строк: {file.row_count}</span></li>)}
        </ul> : <p className="hint">Загруженные файлы появятся здесь.</p>}
      </section>
      <section className={"panel report-panel" + (report ? " is-ready" : "")} aria-labelledby="report-title">
        <div className="report-head"><h2 id="report-title"><span className="step">2</span>Месячный отчёт</h2>
          {report && <button type="button" className="download" disabled={busy || connected === false} onClick={download}><span aria-hidden="true">↓</span> Скачать CSV</button>}
        </div>
        <span className="sr-only" role="status">{report ? "Готов отчёт за " + month(report.month) : ""}</span>
        {report ? <div className="report-body" key={report.month + report.total}>
          <div className="totals"><div><p className="month">{month(report.month)}</p><strong className="total"><CountUp value={report.total} /> <span className="currency">{report.currency}</span></strong></div>
          <dl><div><dt>Включено строк</dt><dd>{report.included_rows}</dd></div><div className="drafts"><dt>Исключено черновиков</dt><dd>{report.excluded_draft_rows}</dd></div></dl></div>
          {report.groups.length ? <div className="table-wrap"><table>
            <thead><tr><th scope="col">Отдел</th><th scope="col">Категория</th><th scope="col">Сумма</th></tr></thead>
            <tbody>{report.groups.map((group, i) => {
              const share = Number(report.total) > 0 ? Math.max(2, Math.round(Number(group.total) / Number(report.total) * 100)) : 0;
              return <tr key={JSON.stringify([group.department, group.category])} style={{"--i": i, "--share": share + "%"} as CSSProperties}>
                <td>{group.department}</td><td>{group.category}</td>
                <td><span className="share" aria-hidden="true"><span /></span><span className="amt">{amount(group.total)} {report.currency}</span></td></tr>;
            })}</tbody>
          </table></div> : <p className="empty">За этот месяц нет расходов, подходящих под условия отчёта.</p>}
        </div> : <div className={"waiting" + (state.files.length && !busy ? " listening" : "")}>
          <div className="voice" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map(i => <span key={i} style={{"--i": i} as CSSProperties} />)}</div>
          <strong>{busy ? "Загружаем реестры…" : state.files.length ? "Ожидаем команду VoiceOS" : "Загрузите реестры, чтобы начать"}</strong>
          {state.files.length > 0 && !busy && <p className="quote">«Собери отчёт за ноябрь 2026 года. Только утверждённые расходы, по отделам и категориям, без имён и почты».</p>}
          {mock && !busy && <button type="button" onClick={() => setState(previous => ({...previous, report: fixture.report}))}>Показать пример отчёта</button>}
        </div>}
      </section>
    </div>
  </main>;
}
