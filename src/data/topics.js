/* ---------- content ---------- */
const topics = [];
function add(id, title, summary, points, code, mistake, qs) {
  topics.push({ id: id, title: title, summary: summary, points: points, code: code, mistake: mistake, qs: qs });
}

add("jsx", "JSX",
  "JSX is a way to write markup inside JavaScript. It looks like HTML, but your build tool turns it into plain JavaScript function calls.",
  [
    "JSX is not HTML. Babel or a similar tool converts every tag into a call that creates a React element.",
    "A component must return one parent. Use a Fragment (~<>...</>~) when you do not want an extra ~div~.",
    "Use ~className~ and ~htmlFor~, because ~class~ and ~for~ are reserved words in JavaScript.",
    "Put JavaScript expressions inside curly braces. Statements such as ~if~ or ~for~ do not work there.",
    "Close every tag, including ~<img />~ and ~<input />~.",
    "The ~style~ prop takes an object with camelCase keys, like ~style={{ backgroundColor: 'red' }}~."
  ],
  "function Welcome() {\n  const name = 'Asha';\n  return (\n    <>\n      <h1 className=\"title\">Hello, {name}</h1>\n      <img src=\"/logo.png\" alt=\"logo\" />\n    </>\n  );\n}",
  "Writing ~class=\"box\"~ instead of ~className=\"box\"~, or putting an ~if~ statement inside curly braces. Use a ternary (~a ? b : c~) inside JSX instead.",
  [
    ["What is JSX?", "JSX is a syntax extension for JavaScript that lets you write HTML-like markup in your components. It is compiled into ~React.createElement~ style calls (or the newer ~jsx~ function) before the browser runs it."],
    ["Is JSX required to use React?", "No. You can call ~React.createElement~ yourself, but that is hard to read. Almost every project uses JSX."],
    ["Why must a component return a single parent element?", "A function can return only one value, and JSX tags become one function call each. Wrapping siblings in one parent, or in a Fragment, gives the function a single value to return."],
    ["What is a Fragment and why use it?", "A Fragment (~<>...</>~) groups elements without adding an extra node to the DOM. It keeps your HTML clean, for example inside a table row where an extra ~div~ would be invalid."],
    ["Does JSX protect against XSS?", "Yes, mostly. React escapes values placed inside curly braces before rendering them. The risky exception is ~dangerouslySetInnerHTML~, which skips that escaping."]
  ]);

add("components", "Components",
  "A component is a JavaScript function that returns JSX. You build a whole app by putting small components together like blocks.",
  [
    "Write components as functions. Class components still work but are rarely used in new code.",
    "The name must start with a capital letter. React treats lowercase names like ~div~ as plain HTML tags.",
    "Components can contain other components. This is called composition.",
    "Keep a component small and focused on one job. Split it when it grows hard to read.",
    "Never define a component inside another component. It is created again on every render and loses its state."
  ],
  "function Avatar({ name }) {\n  return <span className=\"avatar\">{name[0]}</span>;\n}\n\nfunction Header() {\n  return (\n    <header>\n      <Avatar name=\"Asha\" />\n      <h1>My App</h1>\n    </header>\n  );\n}",
  "Naming a component in lowercase, like ~function card()~. React then looks for an HTML tag called ~card~ and nothing renders as expected.",
  [
    ["What is the difference between a function component and a class component?", "A function component is a plain function that returns JSX and uses hooks for state and side effects. A class component extends ~React.Component~ and uses ~this.state~ and lifecycle methods. Function components are the modern standard."],
    ["Why must component names start with a capital letter?", "JSX uses the first letter to decide what a tag means. A lowercase tag is treated as a built-in HTML element, and a capitalised tag is treated as a component you wrote."],
    ["What is component composition?", "Composition means building bigger components by nesting smaller ones, often passing content through ~children~. It is React's preferred way to reuse code instead of inheritance."],
    ["What does it mean for a component to be pure?", "A pure component gives the same output for the same props and state, and does not change anything outside itself while rendering. This lets React render it safely more than once."]
  ]);

add("props", "Props",
  "Props are the inputs of a component. A parent passes them down like HTML attributes, and the child reads them.",
  [
    "Props flow one way: from parent to child.",
    "Props are read-only. A component must never change its own props.",
    "Destructure props in the parameter list to keep code short: ~function Card({ title })~.",
    "Set default values with ~price = 0~ in the destructuring.",
    "Anything written between the opening and closing tags arrives as ~props.children~.",
    "Pass a function as a prop when the child needs to tell the parent something happened."
  ],
  "function Card({ title, price = 0, children }) {\n  return (\n    <div className=\"card\">\n      <h3>{title}</h3>\n      <p>Rs. {price}</p>\n      {children}\n    </div>\n  );\n}\n\n// usage\n<Card title=\"Book\" price={250}>\n  <button>Buy</button>\n</Card>",
  "Trying to change a prop inside the child, like ~props.title = 'New'~. Keep the value in state in the parent and pass a setter function down instead.",
  [
    ["What are props?", "Props (short for properties) are the values a parent component passes to a child. The child receives them as one object and uses them to decide what to show."],
    ["What is the difference between props and state?", "Props come from outside and are read-only. State lives inside the component and can change over time. When state changes, the component re-renders."],
    ["Can a child change the props it receives?", "No. Props are read-only. To change data, the child calls a function the parent passed down, and the parent updates its own state."],
    ["What is prop drilling and how do you avoid it?", "Prop drilling means passing props through many layers of components that do not use them. You can avoid it with Context, a state library, or by restructuring components using ~children~."],
    ["What is the children prop?", "~children~ is a special prop that holds whatever you place between a component's opening and closing tags. It lets a component act as a wrapper for any content."]
  ]);

add("state", "State (useState)",
  "State is a component's memory. When state changes, React renders the component again with the new value.",
  [
    "Call ~useState(initial)~ at the top of the component. It returns the current value and a setter function.",
    "Never change state directly. Always use the setter, or React will not know to re-render.",
    "A state update is not instant. The new value shows up on the next render, so ~count~ right after ~setCount(count + 1)~ is still the old value.",
    "When the new value depends on the old one, pass a function: ~setCount(c => c + 1)~.",
    "Treat objects and arrays as read-only. Copy them with spread (~[...items, newItem]~) and set the copy.",
    "Pass a function to ~useState~ for expensive starting values, so it only runs once."
  ],
  "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}",
  "Mutating state, such as ~items.push(x)~ or ~count++~. The screen does not update. Create a new array or number and give it to the setter.",
  [
    ["What is state in React?", "State is data that belongs to a component and can change while the app runs. When it changes, React re-renders the component to match it."],
    ["Why should you not change state directly?", "React only re-renders when it sees the setter called with a new value. Direct changes skip that, so the screen goes out of sync. Mutating objects also breaks the comparison React uses to detect changes."],
    ["Is setState synchronous?", "No. React batches updates and applies them before the next render. Reading the state variable right after calling the setter gives you the old value."],
    ["When do you use the functional form of the setter?", "Use it when the next state depends on the previous one, such as ~setCount(c => c + 1)~. It always receives the latest value, even when several updates are batched."],
    ["What is lazy initial state?", "If you pass a function to ~useState~, React runs it only on the first render. It avoids repeating slow work, like reading from localStorage, on every render."]
  ]);

add("events", "Event Handling",
  "In React you attach event handlers as props in camelCase, like ~onClick~, and pass them a function.",
  [
    "Use camelCase names: ~onClick~, ~onChange~, ~onSubmit~, ~onKeyDown~.",
    "Pass the function itself, not the result of calling it: ~onClick={handleClick}~.",
    "To send an argument, wrap the call in an arrow function: ~onClick={() => remove(id)}~.",
    "The handler receives a React event object that works the same across browsers.",
    "Call ~e.preventDefault()~ to stop the browser's default action, such as a form reloading the page.",
    "Call ~e.stopPropagation()~ to stop the event from reaching parent elements."
  ],
  "function Actions() {\n  function remove(id) {\n    console.log('Deleted', id);\n  }\n  function handleSubmit(e) {\n    e.preventDefault();\n    console.log('Saved');\n  }\n  return (\n    <form onSubmit={handleSubmit}>\n      <button type=\"button\" onClick={() => remove(7)}>Delete</button>\n      <button type=\"submit\">Save</button>\n    </form>\n  );\n}",
  "Writing ~onClick={remove(7)}~. This calls the function while rendering instead of waiting for the click. Use ~onClick={() => remove(7)}~.",
  [
    ["How are events in React different from plain HTML?", "React uses camelCase names, takes a function instead of a string, and gives you a synthetic event that behaves the same in every browser."],
    ["What is a synthetic event?", "It is React's wrapper around the browser's native event. It offers the same interface everywhere, and you can reach the original through ~e.nativeEvent~."],
    ["How do you pass an argument to an event handler?", "Wrap the handler in an arrow function, like ~onClick={() => remove(id)}~. Passing ~remove(id)~ directly would run it during render."],
    ["What does preventDefault do?", "It stops the browser's built-in behaviour for the event. In a form submit handler it keeps the page from reloading so your code can handle the data."]
  ]);

add("conditional-rendering", "Conditional Rendering",
  "Conditional rendering means showing different JSX depending on a condition. React has no special syntax for it. You use normal JavaScript.",
  [
    "Use an early ~return~ to show a different screen, such as a loading message.",
    "Use a ternary ~condition ? A : B~ when you need one of two outputs.",
    "Use ~condition && <Thing />~ when you only need to show something or nothing.",
    "Returning ~null~ from a component renders nothing.",
    "Watch out for numbers with ~&&~. ~0 && <X />~ prints the digit 0 on the screen."
  ],
  "function Inbox({ messages, user }) {\n  if (!user) return <p>Please log in.</p>;\n  return (\n    <div>\n      {messages.length > 0 ? (\n        <List items={messages} />\n      ) : (\n        <p>No messages</p>\n      )}\n      {user.isAdmin && <AdminPanel />}\n    </div>\n  );\n}",
  "Writing ~{count && <Badge />}~ when ~count~ can be 0. The page shows 0. Use ~{count > 0 && <Badge />}~.",
  [
    ["What are the ways to render conditionally in React?", "You can use an early return, an ~if~ statement before the return, a ternary operator, the logical AND ~&&~ operator, or return ~null~ to show nothing."],
    ["What happens if a component returns null?", "Nothing is rendered for that component. It still runs and can still use hooks, but it adds nothing to the page."],
    ["Why can ~count && <Item />~ show a 0 on screen?", "The ~&&~ operator returns the left side when it is falsy. React prints the number 0, but it skips ~false~, ~null~ and ~undefined~. Compare with ~count > 0~ to avoid it."],
    ["Can you use an if statement inside JSX?", "Not directly inside curly braces, because JSX only accepts expressions. Use a ternary there, or put the ~if~ above the return statement."]
  ]);

add("lists-keys", "Lists & Keys",
  "Use the array ~map~ method to turn data into a list of elements. Each item needs a key so React can track it.",
  [
    "Call ~items.map(item => <li key={item.id}>...</li>)~ inside JSX.",
    "A key must be unique among siblings and stay the same for the same item.",
    "Use a stable id from your data, such as a database id.",
    "Using the array index is fine only for static lists that never reorder, add or remove items.",
    "~key~ is not passed to the component as a prop. Use another name if the child needs the value."
  ],
  "const todos = [\n  { id: 1, text: 'Learn JSX' },\n  { id: 2, text: 'Learn hooks' },\n];\n\nfunction TodoList() {\n  return (\n    <ul>\n      {todos.map(todo => (\n        <li key={todo.id}>{todo.text}</li>\n      ))}\n    </ul>\n  );\n}",
  "Using ~Math.random()~ or the index as the key in a list that can change. Inputs can then keep the wrong text, or items can swap state with each other.",
  [
    ["Why does React need keys?", "Keys let React match each item in the new list with the same item in the old list. With correct keys it only moves or updates what changed, and keeps each item's state attached to the right item."],
    ["Why is using the index as a key a problem?", "If the list is reordered, filtered or has items inserted, the index of an item changes. React then thinks different items are the same, which can show wrong data or mix up input state."],
    ["Do keys need to be unique across the whole app?", "No. They only need to be unique among siblings in the same list."],
    ["Can you read ~key~ inside the child component?", "No. React keeps ~key~ for itself and does not pass it in props. If you need the value, pass it again under another prop name such as ~id~."]
  ]);

add("forms", "Forms (Controlled Inputs)",
  "In a controlled form, React state holds the value of each input. The input shows what is in state, and every keystroke updates the state.",
  [
    "Give the input a ~value~ and an ~onChange~ handler. Without ~onChange~ the field becomes read-only.",
    "For checkboxes use ~checked~ instead of ~value~.",
    "Store many fields in one object and use the input's ~name~ to update the right key.",
    "Call ~e.preventDefault()~ in ~onSubmit~ so the page does not reload.",
    "An uncontrolled input lets the browser hold the value, and you read it with a ref when needed. It is simpler but gives you less control."
  ],
  "function Login() {\n  const [form, setForm] = useState({ email: '', password: '' });\n\n  function handleChange(e) {\n    setForm({ ...form, [e.target.name]: e.target.value });\n  }\n  function handleSubmit(e) {\n    e.preventDefault();\n    console.log(form);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"email\" value={form.email} onChange={handleChange} />\n      <input name=\"password\" type=\"password\" value={form.password} onChange={handleChange} />\n      <button>Login</button>\n    </form>\n  );\n}",
  "Setting ~value~ without ~onChange~. The user cannot type, and React shows a warning in the console.",
  [
    ["What is a controlled component?", "It is a form element whose value is driven by React state. The input shows the state value, and its ~onChange~ handler updates the state."],
    ["What is the difference between controlled and uncontrolled components?", "A controlled input keeps its value in React state. An uncontrolled input keeps the value in the DOM, and you read it when needed with a ref or from the form data on submit."],
    ["How do you handle many inputs with one handler?", "Give each input a ~name~ matching a key in a state object, then update with ~setForm({ ...form, [e.target.name]: e.target.value })~."],
    ["Why does my input not let me type?", "You most likely set ~value~ from state but did not update that state in ~onChange~. The input keeps showing the old value, so typing seems to do nothing."]
  ]);

add("use-effect", "useEffect",
  "useEffect lets a component do work outside of rendering, such as fetching data, setting timers or listening to browser events. It runs after the screen has updated.",
  [
    "The first argument is a function. The second is the dependency array.",
    "No array: runs after every render. Empty array ~[]~: runs once after the first render. With values: runs when any of them changes.",
    "Return a cleanup function to undo the work, such as clearing a timer or removing a listener.",
    "List every value from the component that the effect uses in the dependency array.",
    "In development, Strict Mode runs effects twice on purpose to help you find missing cleanup.",
    "Do not use an effect to calculate something from props or state. Calculate it during render instead."
  ],
  "function Users() {\n  const [users, setUsers] = useState([]);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    fetch('/api/users', { signal: controller.signal })\n      .then(res => res.json())\n      .then(setUsers)\n      .catch(() => {});\n    return () => controller.abort();\n  }, []);\n\n  return <p>{users.length} users</p>;\n}",
  "Forgetting the dependency array, or setting state inside an effect that depends on that same state. The component renders in an endless loop.",
  [
    ["What is useEffect used for?", "It runs side effects: anything that reaches outside the render, like network requests, subscriptions, timers, or changing the page title."],
    ["What does the dependency array do?", "It tells React when to run the effect again. React compares each value with the previous render and re-runs the effect only if one changed."],
    ["What is the cleanup function?", "It is the function you return from the effect. React runs it before the next run of the effect and when the component is removed. Use it to stop timers, close connections and remove listeners."],
    ["Why does my effect run twice in development?", "React Strict Mode mounts, unmounts and mounts components again in development to check that your cleanup is correct. It does not happen in production."],
    ["What causes an infinite loop with useEffect?", "Changing state inside an effect whose dependencies include that state, or putting a new object or function created on each render in the dependency array."]
  ]);

add("use-ref", "useRef",
  "useRef gives you a box that survives re-renders. Changing what is inside the box does not cause a re-render.",
  [
    "~useRef(initial)~ returns an object with a ~current~ property.",
    "Attach it to an element with ~ref={myRef}~ to reach the real DOM node, for example to focus an input.",
    "Use it to keep values that should not trigger a render, such as a timer id or the previous value.",
    "Do not read or write ~ref.current~ during rendering. Do it in event handlers and effects.",
    "If the value should appear on screen, use state instead."
  ],
  "function SearchBox() {\n  const inputRef = useRef(null);\n  return (\n    <>\n      <input ref={inputRef} placeholder=\"Search\" />\n      <button onClick={() => inputRef.current.focus()}>\n        Focus input\n      </button>\n    </>\n  );\n}",
  "Storing something the user needs to see in a ref. The value changes but the screen stays the same because nothing re-renders.",
  [
    ["What is useRef?", "A hook that returns a stable object with a ~current~ property. The same object is returned on every render, and changing ~current~ does not cause a re-render."],
    ["What is the difference between useRef and useState?", "State changes trigger a re-render, and refs do not. Use state for values shown on screen, and refs for values you only need to remember or for reaching a DOM element."],
    ["How do you focus an input on page load?", "Create a ref, attach it to the input, and call ~ref.current.focus()~ inside a ~useEffect~ with an empty dependency array."],
    ["Can useRef store the previous value of a prop or state?", "Yes. Update ~ref.current~ inside an effect after each render. Reading it during the next render gives the value from the previous one."]
  ]);

add("use-context", "useContext",
  "Context lets you share a value with many components without passing props through every level.",
  [
    "Create it with ~createContext(defaultValue)~.",
    "Wrap part of the tree in ~<MyContext.Provider value={...}>~.",
    "Any component below the Provider reads the value with ~useContext(MyContext)~.",
    "When the Provider value changes, every component that reads it re-renders.",
    "Good for things many components need: theme, logged-in user, language.",
    "For very frequent updates, context can cause extra renders. Split it into smaller contexts if needed."
  ],
  "const ThemeContext = createContext('light');\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value=\"dark\">\n      <Toolbar />\n    </ThemeContext.Provider>\n  );\n}\n\nfunction SaveButton() {\n  const theme = useContext(ThemeContext);\n  return <button className={theme}>Save</button>;\n}",
  "Passing a new object as the Provider value on every render, like ~value={{ user, setUser }}~. Every consumer re-renders each time. Memoize it with ~useMemo~ if it matters.",
  [
    ["What problem does Context solve?", "It solves prop drilling, where data has to be passed through many components that do not need it. Context makes the data available to any component below the Provider."],
    ["How do you create and use a context?", "Call ~createContext~, wrap components in its ~Provider~ with a ~value~, and read the value in any child with ~useContext~."],
    ["Does Context replace Redux?", "Not fully. Context is a way to deliver a value. For simple shared state it is enough. Larger apps with complex updates, tooling or caching may still use a state library."],
    ["What is the performance concern with Context?", "Every component that calls ~useContext~ for a context re-renders when its value changes. Keep the value stable, and split unrelated data into separate contexts."]
  ]);

add("use-reducer", "useReducer",
  "useReducer manages state with a function called a reducer. You send it actions that describe what happened, and it returns the next state.",
  [
    "~const [state, dispatch] = useReducer(reducer, initialState)~.",
    "A reducer takes the current state and an action, and returns the new state.",
    "A reducer must be pure. It must not mutate the state or do side effects.",
    "Choose it over ~useState~ when state has many parts or many ways to change.",
    "Combined with Context it makes a small global store without extra libraries."
  ],
  "function reducer(state, action) {\n  switch (action.type) {\n    case 'add':\n      return { count: state.count + 1 };\n    case 'reset':\n      return { count: 0 };\n    default:\n      return state;\n  }\n}\n\nfunction Counter() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return (\n    <button onClick={() => dispatch({ type: 'add' })}>\n      {state.count}\n    </button>\n  );\n}",
  "Mutating state inside the reducer, such as ~state.items.push(x)~. Return a new object instead.",
  [
    ["What is useReducer?", "A hook for state that changes through actions. You write a reducer function that maps the current state and an action to the next state, and call ~dispatch~ to send actions."],
    ["When would you choose useReducer over useState?", "When the next state depends on several values, when many different updates touch the same state, or when you want all update logic in one place that is easy to test."],
    ["What makes a reducer pure?", "It only uses its arguments, returns the same result for the same input, and never mutates the state or calls APIs. Side effects belong in event handlers or effects."],
    ["What is an action?", "A plain object, usually with a ~type~ field and any extra data, that describes what happened, such as ~{ type: 'add', item }~."]
  ]);

add("custom-hooks", "Custom Hooks",
  "A custom hook is a function whose name starts with use and that calls other hooks. It lets you reuse stateful logic between components.",
  [
    "Name it ~useSomething~. React and its lint rules rely on this name.",
    "It can use ~useState~, ~useEffect~ and any other hook, and return anything you like.",
    "Each component that calls it gets its own separate state. Hooks share logic, not data.",
    "Rules of hooks: call them only at the top level, never inside loops, conditions or nested functions.",
    "Call hooks only from components or other hooks."
  ],
  "function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    const saved = localStorage.getItem(key);\n    return saved ? JSON.parse(saved) : initial;\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}\n\n// usage\nconst [name, setName] = useLocalStorage('name', '');",
  "Calling a hook inside an ~if~ or a loop. The order of hooks changes between renders and React throws an error.",
  [
    ["What is a custom hook?", "A JavaScript function starting with ~use~ that calls other hooks to package reusable logic, such as fetching data or syncing with localStorage."],
    ["Do two components using the same custom hook share state?", "No. Every call creates its own state. The hook shares the code, not the values."],
    ["What are the rules of hooks?", "Only call hooks at the top level of a component or custom hook, not in loops, conditions or nested functions, and only call them from React functions. This keeps the order of hooks the same on every render."],
    ["Why must custom hook names start with use?", "It tells React's tools and linter that the function follows the rules of hooks, so they can warn you about mistakes."]
  ]);

add("memo-performance", "Memo & Performance",
  "React is fast by default. memo, useMemo and useCallback skip repeated work, but you should add them only after you find a real slowdown.",
  [
    "~React.memo(Component)~ skips re-rendering a component if its props did not change.",
    "~useMemo(() => value, deps)~ remembers a calculated value between renders.",
    "~useCallback(fn, deps)~ remembers a function so its identity stays the same.",
    "Props are compared by reference. A new object or function every render makes ~memo~ useless.",
    "Use stable keys, avoid huge lists in one go, and split code with ~React.lazy~ and ~Suspense~.",
    "Measure first with the React DevTools Profiler. The newer React Compiler can add much of this memoizing for you."
  ],
  "const Row = React.memo(function Row({ item, onSelect }) {\n  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;\n});\n\nfunction List({ items }) {\n  const [selected, setSelected] = useState(null);\n  const handleSelect = useCallback(id => setSelected(id), []);\n  const total = useMemo(\n    () => items.reduce((sum, i) => sum + i.price, 0),\n    [items]\n  );\n  return (\n    <>\n      <p>Total: {total}</p>\n      <ul>\n        {items.map(i => (\n          <Row key={i.id} item={i} onSelect={handleSelect} />\n        ))}\n      </ul>\n    </>\n  );\n}",
  "Wrapping everything in ~useMemo~ and ~useCallback~ by habit. It adds code and memory cost, and often saves nothing.",
  [
    ["What does React.memo do?", "It wraps a component so React skips re-rendering it when its props are the same as last time. It compares props with a shallow check."],
    ["What is the difference between useMemo and useCallback?", "~useMemo~ remembers the result of a calculation. ~useCallback~ remembers the function itself. ~useCallback(fn, deps)~ is the same as ~useMemo(() => fn, deps)~."],
    ["Why does React.memo sometimes not work?", "If a parent passes a new object, array or function on every render, the prop looks changed each time. Stabilise it with ~useMemo~ or ~useCallback~."],
    ["How do you find performance problems in React?", "Use the Profiler in React DevTools to see which components render and how long they take. Fix the slow ones, instead of optimising everything."],
    ["What is code splitting?", "Loading parts of the app only when needed, using ~React.lazy~ and ~Suspense~. It makes the first page load smaller and faster."]
  ]);

add("react-router", "React Router",
  "React Router shows different components for different URLs in a single-page app, without reloading the page.",
  [
    "Wrap the app in ~BrowserRouter~ and list pages inside ~Routes~ with ~Route path element~.",
    "Use ~Link~ or ~NavLink~ instead of ~a~ tags, so the page does not reload.",
    "Read URL parameters such as ~/users/:id~ with the ~useParams~ hook.",
    "Move to another page from code with ~useNavigate~.",
    "Nested routes share a layout. The parent renders ~Outlet~ where the child page appears.",
    "These examples use the ~react-router-dom~ package. Newer versions (v7) import the same things from ~react-router~."
  ],
  "import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';\n\nfunction User() {\n  const { id } = useParams();\n  return <h2>User {id}</h2>;\n}\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <Link to=\"/\">Home</Link>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/users/:id\" element={<User />} />\n        <Route path=\"*\" element={<NotFound />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}",
  "Using a normal ~<a href>~ for internal links. The browser reloads the whole page and the app state is lost.",
  [
    ["What is React Router?", "A library that maps URLs to components in a single-page app. It changes what is shown when the URL changes, without a full page reload."],
    ["What is the difference between Link and NavLink?", "~Link~ navigates to a route. ~NavLink~ does the same and also knows whether it matches the current URL, so you can style the active link."],
    ["How do you read a URL parameter?", "Define the route with a colon, like ~/users/:id~, and call ~useParams()~ in the component. It returns an object such as ~{ id: '5' }~."],
    ["How do you navigate from code, for example after login?", "Call ~const navigate = useNavigate()~, then ~navigate('/dashboard')~ when the action finishes."],
    ["What is Outlet used for?", "~Outlet~ marks the spot in a parent route's layout where the matching child route is rendered. It is how nested routes and shared layouts work."]
  ]);

add("lifting-state-up", "Lifting State Up",
  "When two components need the same data, move the state to their closest common parent and pass it down as props.",
  [
    "Siblings cannot share state directly. Their parent must hold it.",
    "Pass the value down as a prop and pass a setter function down so children can request a change.",
    "This keeps one source of truth, so two parts of the screen never disagree.",
    "If the state has to travel through many levels, consider Context.",
    "Keep state as low as possible. Lift it only as far as it needs to go."
  ],
  "function Parent() {\n  const [temp, setTemp] = useState(20);\n  return (\n    <>\n      <TempInput value={temp} onChange={setTemp} />\n      <TempDisplay value={temp} />\n    </>\n  );\n}\n\nfunction TempInput({ value, onChange }) {\n  return (\n    <input\n      type=\"number\"\n      value={value}\n      onChange={e => onChange(Number(e.target.value))}\n    />\n  );\n}",
  "Keeping a copy of the same data in two components. The copies drift apart. Store it once in the parent.",
  [
    ["What does lifting state up mean?", "It means moving shared state from child components to their nearest common parent, then passing the value and the update function down through props."],
    ["Why not keep a separate copy of the state in each sibling?", "The copies can get out of sync. A single source of truth in the parent guarantees every child shows the same value."],
    ["When should you use Context instead of lifting state?", "When the state is needed by many components at different depths and passing props through every level becomes tedious and noisy."],
    ["How can a child update the parent's state?", "The parent passes a function (often the setter) as a prop, and the child calls it, for example in an ~onChange~ handler."]
  ]);

add("rendering-vdom", "Rendering & Virtual DOM",
  "Rendering means React calls your component to find out what the screen should look like. React then updates only the parts of the real page that changed.",
  [
    "React works in two steps. Render: call components and compare the result with the last one. Commit: apply only the differences to the real DOM.",
    "The virtual DOM is a lightweight copy of the page kept as plain objects. Comparing the two copies is called diffing, or reconciliation.",
    "A component renders again when its state changes, when its parent renders, or when a context it reads changes.",
    "When a parent renders, all its children render too, unless they are wrapped in ~React.memo~.",
    "Rendering must be pure. Do not change outside variables or call APIs while rendering.",
    "React batches several state updates into one render to save work."
  ],
  "function Parent() {\n  const [n, setN] = useState(0);\n  return (\n    <>\n      <button onClick={() => setN(n + 1)}>{n}</button>\n      {/* Child renders again too, unless wrapped in React.memo */}\n      <Child />\n    </>\n  );\n}",
  "Thinking a re-render means the whole page is rebuilt. React runs your functions again, but changes only the DOM nodes that differ.",
  [
    ["What is the virtual DOM?", "A lightweight JavaScript representation of the UI. React builds a new one after each change, compares it with the previous one, and updates the real DOM only where they differ."],
    ["What is reconciliation?", "The process React uses to compare the new tree of elements with the old one and decide the smallest set of changes needed in the real DOM."],
    ["What makes a component re-render?", "A change in its own state, a re-render of its parent, or a change in a context value it uses. A prop change alone does not matter if the parent did not render."],
    ["Does a re-render mean the DOM is updated?", "No. A render only calls your function. React updates the DOM in the commit step, and only for the parts that actually changed."]
  ]);


export { topics };
