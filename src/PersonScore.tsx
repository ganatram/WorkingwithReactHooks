import { useEffect, useState, useRef, useMemo, useCallback } from 'react';
import { getPerson } from './getPerson';
import { Reset } from './Reset';

function sillyExpensiveFunction() {
  console.log('Executing silly function');

  let sum = 0;

  for (let i = 0; i < 10000; i++) {
    sum += i;
  }

  return sum;
}

export function PersonScore() {
  const [name, setName] = useState<string | undefined>();
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const addButtonRef = useRef<HTMLButtonElement>(null);

  //useState with useEffect
  useEffect(() => {
    getPerson().then((person) => {
      setLoading(false);
      setName(person.name);
    });
  }, []);

  useEffect(() => {
    if (!loading) {
      addButtonRef.current?.focus();
    }
  }, [loading]);

  //   const expensiveCalculation = sillyExpensiveFunction();

  const expensiveCalculation = useMemo(
    () => sillyExpensiveFunction(),

    [],
  );

  /* function handleReset() {
    setScore(0);
  }
 */

  const handleReset = useCallback(
    () => setScore(0),

    [],
  );

  if (loading) {
    return <div>Loading ...</div>;
  }

  /* useEffect(() => {
    getPerson().then((person) => console.log(person));
  }, []); */

  // use effect with direct async produces Error
  /* useEffect(async () => {
    const person = await getPerson();

    console.log(person);
  }, []); */

  // works but less readable hence go for former syntax above.
  /* useEffect(() => {
    async function getThePerson() {
      const person = await getPerson();

      console.log(person);
    }

    getThePerson();
  }, []); */

  //   return null;

  return (
    <div>
      <h3>
        {name}, {score}
      </h3>

      <p>{expensiveCalculation}</p>

      <button ref={addButtonRef} onClick={() => setScore(score + 1)}>
        Add
      </button>
      <button onClick={() => setScore(score - 1)}>Subtract</button>

      {/* <button onClick={() => setScore(0)}>Reset</button> */}

      {/* <Reset onClick={() => setScore(0)} /> */}

      <Reset ResetProp={handleReset} />
    </div>
  );
}
