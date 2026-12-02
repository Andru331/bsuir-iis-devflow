import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { begin, fail, reset, succeed } from '../store/contact';
import { isValidEmail } from '../validate';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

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

  return <Form onSubmit={submit} aria-busy={status === 'loading'}>
    <Form.Group className="field" controlId="contact-name"><Form.Label>Имя</Form.Label>
      <Form.Control name="name" autoComplete="name" required maxLength={100} /></Form.Group>
    <Form.Group className="field" controlId="contact-email"><Form.Label>Email</Form.Label>
      <Form.Control name="email" type="email" autoComplete="email" required maxLength={254} /></Form.Group>
    <Form.Group className="field" controlId="contact-message"><Form.Label>Сообщение</Form.Label>
      <Form.Control as="textarea" name="message" placeholder="Расскажите о проекте" rows="4" required maxLength={2000} /></Form.Group>
    <Form.Check className="mb-3" id="simulate-error" label="Симулировать сбой отправки" checked={simulateError}
      onChange={(event) => setSimulateError(event.target.checked)} />
    <Button className="action" type="submit" disabled={status === 'loading'}>Отправить</Button>
  </Form>;
}

export function Contact() {
  return <section className="page-section">
    <h1 className="page-title">Контакты</h1>
    <p>Расскажите, какой интерфейс вы хотите разработать.</p>
    <div className="contact-panel"><ContactForm /><Notification /></div>
  </section>;
}
