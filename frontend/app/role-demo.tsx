"use client";
import { useState, type CSSProperties, type FormEvent } from "react";
import Workspace from "./workspace";
import scenarios from "../mocks/roles.json";

// Role scenarios come from the current frontend (mocks/roles.json); this file restyles them.
const roles = ["Бухгалтер", ...scenarios.map(item => item.role)];

export default function RoleDemo({mock}: {mock: boolean}) {
  const [role, setRole] = useState(-1);
  const [result, setResult] = useState(false);
  const scenario = scenarios[role];
  const [text, setText] = useState("");
  const [command, setCommand] = useState<{text: string; id: number}>();

  function send(event: FormEvent) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    if (scenario) setResult(true);
    else setCommand({text: value, id: Date.now()});
  }

  function chooseRole(next: number) {
    setRole(next);
    setResult(false);
    setText("");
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
    <form className="command-bar" onSubmit={send} role="search" aria-label="Запрос к VoiceOS">
      <span className="command-mic" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <i key={i} style={{"--i": i} as CSSProperties} />)}</span>
      <input value={text} onChange={event => setText(event.target.value)} aria-label="Запрос к VoiceOS"
        placeholder={scenario ? "«" + scenario.command + "»" : "«Собери отчёт за ноябрь 2026. Только утверждённые, по отделам и категориям»"} />
      <button type="submit" disabled={!text.trim()}>Отправить</button>
    </form>

    <div hidden={!!scenario}><Workspace mock={mock} paused={!!scenario} command={command} /></div>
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
