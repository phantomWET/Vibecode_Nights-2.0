"use client";
import { useState, type CSSProperties } from "react";
import Workspace from "./workspace";
import scenarios from "../mocks/roles.json";

// Role scenarios come from the current frontend (mocks/roles.json); this file restyles them.
const roles = ["Бухгалтер", ...scenarios.map(item => item.role)];

export default function RoleDemo({mock}: {mock: boolean}) {
  const [role, setRole] = useState(-1);
  const [result, setResult] = useState(false);
  const scenario = scenarios[role];

  function chooseRole(next: number) {
    setRole(next);
    setResult(false);
  }

  return <div className="product-shell">
    <nav className="role-bar" aria-label="Сценарии VoiceOS">
      <span className="role-label">Роль</span>
      <div className="role-options" role="radiogroup" aria-label="Выберите роль">
        {roles.map((name, index) => <label key={name} className={role === index - 1 ? "is-active" : ""}>
          <input type="radio" name="presentation-role" value={index - 1}
            checked={role === index - 1} onChange={() => chooseRole(index - 1)} />
          <span>{name}</span>
        </label>)}
      </div>
    </nav>

    <div hidden={!!scenario}><Workspace mock={mock} paused={!!scenario} /></div>
    {scenario && <main key={scenario.role}>
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Голосовой помощник · {scenario.role}</p>
          <h1>{scenario.title}</h1>
          <p className="lead">Пример команды для этой роли. Данные вымышленные.</p>
        </div>
        <span className="status status-ok" role="status"><i aria-hidden="true" />Демосценарий</span>
      </header>
      <div className="workspace">
        <section className="panel" aria-labelledby="role-command">
          <h2 id="role-command"><span className="step">1</span>Команда</h2>
          <div className={"waiting" + (result ? "" : " listening")}>
            <div className="voice" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map(i => <span key={i} style={{"--i": i} as CSSProperties} />)}</div>
            <p className="quote">«{scenario.command}»</p>
            {!result && <button type="button" onClick={() => { setResult(true); document.getElementById("role-response")?.focus(); }}>Показать ответ</button>}
          </div>
        </section>
        <section className={"panel report-panel" + (result ? " is-ready" : "")} aria-labelledby="role-response">
          <h2 id="role-response" tabIndex={-1}><span className="step">2</span>Результат</h2>
          <span className="sr-only" role="status">{result ? scenario.summary : ""}</span>
          {result ? <div className="report-body">
            <div className="totals role-summary"><strong>{scenario.summary}</strong></div>
            <div className="table-wrap" role="region" aria-label={scenario.title} tabIndex={0}>
              <table>
                <thead><tr>{scenario.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
                <tbody>{scenario.rows.map((row, i) => <tr key={JSON.stringify(row)} style={{"--i": i} as CSSProperties}>{row.map((cell, index) =>
                  <td key={index}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div> : <div className="waiting"><strong>Ожидаем команду VoiceOS</strong></div>}
        </section>
      </div>
    </main>}
  </div>;
}
