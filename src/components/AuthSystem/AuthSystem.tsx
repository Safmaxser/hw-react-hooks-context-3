import { useState, useEffect } from 'react';
import type { FormEventHandler, ChangeEventHandler, MouseEventHandler } from 'react';
import type { TokenModel, ProfileModel, NewsModel } from '../../models';
import { FormLogin, ProfilePanel, LogoPanel, NewsList } from '..';
import { useJsonFetch } from '../../hooks';

const url = import.meta.env.VITE_URL;

export function AuthSystem() {
  const [valueUsername, setValueUsername] = useState<string>('');
  const [valuePassword, setValuePassword] = useState<string>('');
  const [token, setToken] = useState<string | undefined>(undefined);

  const authRequest: () => void = async () => {
    try {
      const response = await fetch(`${url}/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          login: valueUsername,
          password: valuePassword 
        })
      });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      const result: TokenModel = await response.json();
      setToken(result.token); 
    } catch (error) {  
      console.error('Ошибка при выполнении запроса:', error);   
    } finally {
      setValueUsername('');
      setValuePassword('');
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setToken(token); 
    }
  }, []);

  useEffect(() => {
    if (token) {
      localStorage.setItem('authToken', token);    
    } else {
      localStorage.removeItem('authToken');
    }      
  }, [token]);

  const [profile] = useJsonFetch<ProfileModel>(
    `${url}/private/me`,
    token,
    setToken
  );

  const [news] = useJsonFetch<NewsModel[]>(
    `${url}/private/news`,
    token,
    setToken
  );

  const onChangeUsername: ChangeEventHandler<HTMLInputElement> = (event) => {
    setValueUsername(event.target.value);
  }

  const onChangePassword: ChangeEventHandler<HTMLInputElement> = (event) => {
    setValuePassword(event.target.value);
  }

  const onSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (valueUsername.length <= 0) {   
      return
    }
    if (valuePassword.length <= 0) {   
      return
    }
    authRequest();  
  }

  const onLogout: MouseEventHandler<HTMLButtonElement> = () => {
    setToken(undefined);
  }

  return (
    <div className="auth-system">
      <div className="auth-system__header">
        <h2 className="auth-system__title">
          Neto Social
        </h2>
        {!profile ? (
          <FormLogin
            onSubmit={onSubmit}
            valueUsername={valueUsername}
            valuePassword={valuePassword}
            onChangeUsername={onChangeUsername}            
            onChangePassword={onChangePassword}
          />
        ) : (
          <ProfilePanel profile={profile} onLogout={onLogout} />
        )}        
      </div>
      <div className="auth-system__body">
        {!news ? (
          <LogoPanel />
        ) : (
          <NewsList news={news} />
        )} 
      </div>
    </div>
  );
}
