import { useEffect, useState } from "react";

function useDebounce(value: string) {
  const [data, setData] = useState(value);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    timer = setTimeout(() => {
      setData(value);
    }, 1000);

    return () => timer && clearTimeout(timer);
  }, [value]);

  return data;
}

export default useDebounce;
