import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { begin, fail, reset, succeed } from '../store/contact';
import { isValidEmail } from '../validate';
import { Button } from './Button/Button';

export function Notification() {
  const { status, message, receipt } = useSelector((state) => state.contact);
  return <div data-status={status} role="status" aria-atomic="true">
    {message && <p className="message-status" data-status={status}>{message}</p>}
    {receipt && <p className="message-status">Принято от {receipt.name}: {receipt.message}</p>}
  </div>;
}

async function sendContact(values, simulateError) {
  await new Promise((resolve) => setTimeout(resolve, 1100));
  if (simulateError) throw new Error('Тестовый сбой отправки. Повторите попытку.');
  return null;
}

function ContactForm() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.contact.status);
  const [simulateError, setSimulateError] = useState(false);
  useEffect(() => { dispatch(reset()); }, [dispatch]);

  async function submit(event) {
    event.preventDefault();
    if (status === 'loading') return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!values.name.trim() || !isValidEmail(values.email) || !values.message.trim()) {
      dispatch(fail('Заполните имя, email и сообщение.'));
      return;
    }
    dispatch(begin());
    try {
      dispatch(succeed(await sendContact(values, simulateError)));
      form.reset();
      setSimulateError(false);
    } catch (error) {
      dispatch(fail(error.message));
    }
  }

  return <form onSubmit={submit} aria-busy={status === 'loading'}>
    <div className="field"><label htmlFor="contact-name">Имя</label>
      <input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></div>
    <div className="field"><label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
    <div className="field"><label htmlFor="contact-message">Сообщение</label>
      <textarea id="contact-message" name="message" placeholder="Расскажите о проекте" rows="4" required maxLength={2000} /></div>
    <div className="field"><label><input type="checkbox" checked={simulateError}
      onChange={(event) => setSimulateError(event.target.checked)} /> Симулировать сбой отправки</label></div>
    <Button type="submit" disabled={status === 'loading'}>Отправить</Button>
  </form>;
}

export function Contact() {
  return <section className="page-section">
    <h1 className="page-title">Контакты</h1>
    <p>Расскажите, какой интерфейс вы хотите разработать.</p>
    <div className="contact-panel"><ContactForm /><Notification /></div>
  </section>;
}
