import { useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

export function useJsonFetch<T>(
  url: string,
  token: string | undefined,
  setToken: Dispatch<SetStateAction<string | undefined>>
): [T | undefined] {
  const [data, setData] = useState<T | undefined>(undefined);

  useEffect(() => {
    const fetchData: () => void = async () => {
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          }
        });
        if (!response.ok) {
          if (response.status === 401) {
            setToken(undefined);
          }
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        const result: T = await response.json();
        setData(result);   
      } catch (error) {
        console.error('Ошибка при выполнении запроса:', error); 
      }
    };
    if (token) {
      fetchData();
    } else {
      setData(undefined);
    }
  }, [url, token, setToken]);

  return [ data ];
}
