import { createRoot } from 'react-dom/client';
import { useEffect, useRef, useState } from 'react';
import './theme.css';
import './tracker.css';

async function api(path, method = 'GET', body, signal) {
  const response = await fetch('/api/' + path, {
    method,
    signal,
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'Ошибка API.');
  return data;
}

function Tasks() {
  const [tasks, setTasks] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    api('tasks', 'GET', undefined, controller.signal).then(setTasks).catch((exception) => {
      if (!controller.signal.aborted) setError(exception.message);
    });
    return () => controller.abort();
  }, []);

  async function change(path, method, data, update) {
    setError('');
    setBusy(true);
    try {
      const saved = await api(path, method, data);
      setTasks((list) => update(list, saved));
      return true;
    } catch (exception) {
      setError(exception.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const title = new FormData(form).get('title');
    if (await change('tasks', 'POST', { title }, (list, saved) => [...list, saved])) form.reset();
  }

  return <section className="page-section">
    <h1 className="page-title">Задачи</h1>
    <p>Добавляйте задачи и отмечайте выполненные.</p>
    {error && <p role="alert" className="message-status" data-status="error">{error}</p>}
    {tasks ? <div className="tracker-panel">
      <form className="new-task" onSubmit={add}>
        <div className="field"><label htmlFor="title">Новая задача</label>
          <input id="title" name="title" required maxLength={140} />
        </div>
        <button className="action" disabled={busy}>Добавить</button>
      </form>
      {tasks.length ? <ul className="task-list">
        {tasks.map((task) => <li key={task._id}>
          <label><input type="checkbox" checked={task.completed} disabled={busy}
            onChange={(event) => change('tasks/' + task._id, 'PATCH', { completed: event.target.checked },
              (list, saved) => list.map((item) => item._id === saved._id ? saved : item))} /> {task.title}</label>
          <span>{task.completed ? 'Выполнена' : 'В работе'}</span>
        </li>)}
      </ul> : <p>Задач пока нет.</p>}
    </div> : !error && <p role="status">Загружаем задачи…</p>}
  </section>;
}

function TaskChart({ summary, onError }) {
  const element = useRef(null);
  useEffect(() => {
    const target = element.current;
    let active = true;
    let plotly;
    async function draw() {
      plotly = (await import('plotly.js-basic-dist-min')).default;
      if (!active) return;
      await plotly.newPlot(target, [{
        type: 'bar',
        x: ['Выполнено', 'Не выполнено'],
        y: [summary.completed, summary.pending],
        text: [String(summary.completed), String(summary.pending)],
        textposition: 'outside',
        marker: { color: ['#24664e', '#653f8f'] },
        hovertemplate: '%{x}: %{y}<extra></extra>',
      }], {
        margin: { t: 55, b: 76, l: 70, r: 28 },
        title: { text: 'Количество задач по статусу' },
        xaxis: { title: { text: 'Статус' }, fixedrange: true },
        yaxis: { title: { text: 'Число задач' }, dtick: 1, fixedrange: true,
          range: [0, Math.max(summary.completed, summary.pending) + 1] },
        font: { family: 'system-ui, sans-serif', color: '#162626' },
        height: 390,
      }, { responsive: true, displayModeBar: false });
    }
    draw().catch((error) => { if (active) onError(error.message); });
    return () => { active = false; if (plotly) plotly.purge(target); };
  }, [summary, onError]);

  return <div ref={element} aria-hidden="true" />;
}

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    api('analytics/summary', 'GET', undefined, controller.signal).then(setSummary).catch((exception) => {
      if (!controller.signal.aborted) setError(exception.message);
    });
    return () => controller.abort();
  }, []);

  return <section className="page-section">
    <h1 className="page-title">Статистика задач</h1>
    <p>Состояние общего списка задач.</p>
    {error && <p role="alert" className="message-status" data-status="error">{error}</p>}
    {summary ? <div className="tracker-panel">
      <dl className="totals">
        <div><dt>Выполнено</dt><dd>{summary.completed}</dd></div>
        <div><dt>Не выполнено</dt><dd>{summary.pending}</dd></div>
      </dl>
      {!error && <TaskChart summary={summary} onError={setError} />}
    </div> : !error && <p role="status">Загружаем статистику…</p>}
  </section>;
}

const dashboard = window.location.pathname === '/dashboard';
createRoot(document.getElementById('root')).render(<>
  <a className="skip-link action" href="#main">К основному содержимому</a>
  <header className="site-header"><div className="shell header-inner">
    <a className="brand" href="/">Task Tracker</a>
    <nav className="nav-links" aria-label="Основная навигация">
      <a href="/" aria-current={!dashboard ? 'page' : undefined}>Задачи</a>
      <a href="/dashboard" aria-current={dashboard ? 'page' : undefined}>Дашборд</a>
    </nav>
  </div></header>
  <main className="shell" id="main" tabIndex={-1}>{dashboard ? <Dashboard /> : <Tasks />}</main>
</>);
