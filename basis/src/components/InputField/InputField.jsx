import { useState } from 'react';
import { Button } from '../Button/Button';

export function InputField() {
  const [value, setValue] = useState('');
  return <div className="contact-panel">
    <div className="field">
      <label htmlFor="demo-email">Email</label>
      <input id="demo-email" type="email" placeholder="name@example.com"
        value={value} onChange={(event) => setValue(event.target.value)} />
    </div>
    <Button onClick={() => console.log(value)}>Показать значение в консоли</Button>
  </div>;
}
