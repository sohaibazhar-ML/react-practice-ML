import Container from '../components/Container';
import { useState, useReducer, useContext, createContext, useRef, useImperativeHandle, forwardRef, useEffect, useLayoutEffect, useInsertionEffect, useMemo, useCallback, useTransition, useDeferredValue, useDebugValue, useId, useSyncExternalStore, useActionState } from 'react';

// Context for useContext example
const ThemeContext = createContext('light');

// ========== STATE HOOKS ==========

// useState - Simple counter
function UseStateExample() {
  const [count, setCount] = useState(0);
  // useState declares a state variable that you can update directly
  
  return (
    <div className="hook-example">
      <h3>useState</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// useReducer - Counter with reducer
function counterReducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
    case 'reset': return { count: 0 };
    default: return state;
  }
}

function UseReducerExample() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  // useReducer declares a state variable with update logic in a reducer function
  
  return (
    <div className="hook-example">
      <h3>useReducer</h3>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}

// ========== CONTEXT HOOKS ==========

function UseContextExample() {
  const theme = useContext(ThemeContext);
  // useContext reads and subscribes to a context
  
  return (
    <div className="hook-example">
      <h3>useContext</h3>
      <p>Current theme: {theme}</p>
    </div>
  );
}

// ========== REF HOOKS ==========

function UseRefExample() {
  const inputRef = useRef(null);
  // useRef declares a ref - holds information not used for rendering (like DOM node)
  
  const focusInput = () => {
    inputRef.current?.focus();
  };
  
  return (
    <div className="hook-example">
      <h3>useRef</h3>
      <input ref={inputRef} type="text" placeholder="Click button to focus" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

// useImperativeHandle - Custom ref
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => { if (inputRef.current) inputRef.current.value = ''; }
  }));
  // useImperativeHandle customizes the ref exposed by component
  
  return <input ref={inputRef} {...props} />;
});

function UseImperativeHandleExample() {
  const inputRef = useRef(null);
  
  return (
    <div className="hook-example">
      <h3>useImperativeHandle</h3>
      <CustomInput ref={inputRef} placeholder="Custom input" />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
      <button onClick={() => inputRef.current?.clear()}>Clear</button>
    </div>
  );
}

// ========== EFFECT HOOKS ==========

function UseEffectExample() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
    // useEffect connects component to external system (browser DOM)
    return () => {
      document.title = 'React Hooks';
    };
  }, [count]);
  
  return (
    <div className="hook-example">
      <h3>useEffect</h3>
      <p>Count: {count} (check page title)</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

function UseLayoutEffectExample() {
  const [width, setWidth] = useState(0);
  const divRef = useRef(null);
  
  useLayoutEffect(() => {
    // useLayoutEffect fires before browser repaints - measure layout here
    if (divRef.current) {
      setWidth(divRef.current.offsetWidth);
    }
  });
  
  return (
    <div className="hook-example">
      <h3>useLayoutEffect</h3>
      <div ref={divRef} style={{ padding: '10px', border: '1px solid #ccc' }}>
        Width: {width}px
      </div>
    </div>
  );
}

function UseInsertionEffectExample() {
  const [theme, setTheme] = useState('light');
  
  useInsertionEffect(() => {
    // useInsertionEffect fires before React makes DOM changes - insert dynamic CSS
    const style = document.createElement('style');
    style.textContent = `.dynamic-style { color: ${theme === 'light' ? 'black' : 'white'}; }`;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, [theme]);
  
  return (
    <div className="hook-example">
      <h3>useInsertionEffect</h3>
      <p className="dynamic-style">Dynamic styled text</p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  );
}

// ========== PERFORMANCE HOOKS ==========

function UseMemoExample() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  
  const expensiveValue = useMemo(() => {
    // useMemo caches result of expensive calculation
    console.log('Calculating...');
    return count * multiplier * 1000;
  }, [count, multiplier]);
  
  return (
    <div className="hook-example">
      <h3>useMemo</h3>
      <p>Count: {count}, Multiplier: {multiplier}</p>
      <p>Expensive Value: {expensiveValue}</p>
      <button onClick={() => setCount(count + 1)}>Count++</button>
      <button onClick={() => setMultiplier(multiplier + 1)}>Multiplier++</button>
    </div>
  );
}

function UseCallbackExample() {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    // useCallback caches function definition before passing to optimized component
    setCount(c => c + 1);
  }, []);
  
  return (
    <div className="hook-example">
      <h3>useCallback</h3>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}

function UseTransitionExample() {
  const [isPending, startTransition] = useTransition();
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    // useTransition marks state transition as non-blocking
    startTransition(() => {
      setCount(c => c + 1);
    });
  };
  
  return (
    <div className="hook-example">
      <h3>useTransition</h3>
      <p>Count: {count}</p>
      <p>{isPending ? 'Updating...' : 'Ready'}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}

function UseDeferredValueExample() {
  const [text, setText] = useState('');
  const deferredText = useDeferredValue(text);
  // useDeferredValue defers updating non-critical UI part
  
  return (
    <div className="hook-example">
      <h3>useDeferredValue</h3>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type here" />
      <p>Deferred: {deferredText}</p>
    </div>
  );
}

// ========== OTHER HOOKS ==========

function useCustomHook(value) {
  useDebugValue(value > 10 ? 'High' : 'Low');
  // useDebugValue customizes label in React DevTools
  return value * 2;
}

function UseDebugValueExample() {
  const [value, setValue] = useState(5);
  const doubled = useCustomHook(value);
  
  return (
    <div className="hook-example">
      <h3>useDebugValue</h3>
      <p>Value: {value}, Doubled: {doubled}</p>
      <p>(Check React DevTools for custom label)</p>
      <button onClick={() => setValue(value + 1)}>Increment</button>
    </div>
  );
}

function UseIdExample() {
  const id = useId();
  // useId associates unique ID with component (for accessibility APIs)
  
  return (
    <div className="hook-example">
      <h3>useId</h3>
      <label htmlFor={id}>Label for input:</label>
      <input id={id} type="text" placeholder="Unique ID" />
      <p>ID: {id}</p>
    </div>
  );
}

// External store for useSyncExternalStore
function createStore(initialState) {
  let state = initialState;
  let listeners = [];
  
  return {
    getState: () => state,
    subscribe: (listener) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    },
    setState: (newState) => {
      state = newState;
      listeners.forEach(listener => listener());
    }
  };
}

const store = createStore(0);

function UseSyncExternalStoreExample() {
  const count = useSyncExternalStore(
    store.subscribe,
    store.getState
  );
  // useSyncExternalStore subscribes component to external store
  
  return (
    <div className="hook-example">
      <h3>useSyncExternalStore</h3>
      <p>Store value: {count}</p>
      <button onClick={() => store.setState(count + 1)}>Increment</button>
    </div>
  );
}

function UseActionStateExample() {
  async function updateName(prevState, formData) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return formData.get('name') || prevState;
  }
  
  const [name, formAction, isPending] = useActionState(updateName, '');
  // useActionState manages state of actions
  
  return (
    <div className="hook-example">
      <h3>useActionState</h3>
      <form action={formAction}>
        <input name="name" placeholder="Enter name" />
        <button type="submit" disabled={isPending}>
          {isPending ? 'Submitting...' : 'Submit'}
        </button>
      </form>
      <p>Name: {name}</p>
    </div>
  );
}

// ========== MAIN HOOKS PAGE ==========

function Hooks() {
  return (
    <Container>
      <div className="page-content">
        <h1>React Hooks Examples</h1>
        <p>Small examples demonstrating all built-in React Hooks</p>
        
        <section className="hooks-section">
          <h2>State Hooks</h2>
          <UseStateExample />
          <UseReducerExample />
        </section>
        
        <section className="hooks-section">
          <h2>Context Hooks</h2>
          <ThemeContext.Provider value="dark">
            <UseContextExample />
          </ThemeContext.Provider>
        </section>
        
        <section className="hooks-section">
          <h2>Ref Hooks</h2>
          <UseRefExample />
          <UseImperativeHandleExample />
        </section>
        
        <section className="hooks-section">
          <h2>Effect Hooks</h2>
          <UseEffectExample />
          <UseLayoutEffectExample />
          <UseInsertionEffectExample />
        </section>
        
        <section className="hooks-section">
          <h2>Performance Hooks</h2>
          <UseMemoExample />
          <UseCallbackExample />
          <UseTransitionExample />
          <UseDeferredValueExample />
        </section>
        
        <section className="hooks-section">
          <h2>Other Hooks</h2>
          <UseDebugValueExample />
          <UseIdExample />
          <UseSyncExternalStoreExample />
          <UseActionStateExample />
        </section>
      </div>
    </Container>
  );
}

export default Hooks;

