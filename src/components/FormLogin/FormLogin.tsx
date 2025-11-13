import type { JSX, ChangeEventHandler } from 'react';

export type FormLoginProps = JSX.IntrinsicElements['form'] & {
  valueUsername: string,
  valuePassword: string,
  onChangeUsername: ChangeEventHandler<HTMLInputElement>,  
  onChangePassword: ChangeEventHandler<HTMLInputElement>
}

export function FormLogin({ valueUsername, valuePassword, onChangeUsername, onChangePassword, ...props }: FormLoginProps) {
  return (
    <form {...props} className="auth-system__form">
      <input
        type="text"
        placeholder="Username"
        value={valueUsername}
        onChange={onChangeUsername}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={valuePassword}
        onChange={onChangePassword}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}
