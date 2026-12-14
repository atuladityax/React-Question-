/* React Main Concepts: 14 topics, 155 interview questions */

const mainConcepts = [
  {
    "id": "introduction-to-react",
    "title": "Introduction To React",
    "qs": [
      [
        "What is React?",
        "React is an open-source JavaScript library used to build user interfaces. It allows us to create reusable components and update the UI when data changes."
      ],
      [
        "Is React a library or a framework?",
        "React is a JavaScript library because it mainly focuses on building user interfaces. We can use additional libraries for routing, state management and other features."
      ],
      [
        "What are the main features of React?",
        "Component-based architecture\n Reusable components\n JSX\n Virtual DOM\n One-way data flow\n State management\n Declarative UI"
      ],
      [
        "What are the advantages of React?",
        "React makes applications easier to develop and maintain by allowing us to create reusable components, manage state and update the UI efficiently."
      ],
      [
        "What is a Single Page Application (SPA)?",
        "A Single Page Application loads a single HTML page and dynamically updates its content without reloading the entire page whenever the user navigates."
      ],
      [
        "Is React only used for SPAs?",
        "No. React can be used for single-page applications, server-rendered applications, static websites and individual parts of existing websites."
      ],
      [
        "What is declarative programming in React?",
        "Declarative programming means describing what the UI should look like based on the current data. React handles the necessary DOM updates."
      ],
      [
        "What is one-way data binding in React?",
        "One-way data binding means data flows in one direction, from parent components to child components through props."
      ]
    ]
  },
  {
    "id": "jsx",
    "title": "Jsx",
    "qs": [
      [
        "What is JSX?",
        "JSX stands for JavaScript XML. It is a JavaScript syntax extension that allows us to write HTML-like code inside JavaScript.\n    const element = <h1>Hello World</h1>;"
      ],
      [
        "Is JSX necessary in React?",
        "No. JSX is not compulsory. We can use ~React.createElement()~ instead, but JSX makes the code easier to read and write."
      ],
      [
        "Can browsers understand JSX directly?",
        "No. Browsers cannot understand JSX directly. Tools such as Babel or SWC transform JSX into JavaScript that browsers can understand."
      ],
      [
        "How do you write JavaScript expressions inside JSX?",
        "We use curly braces to write JavaScript expressions inside JSX.\n    const name = \"Rahul\";\n    return <h1>Hello {name}</h1>;"
      ],
      [
        "Why do React component names start with a capital letter?",
        "React treats lowercase names as built-in HTML elements and capitalized names as custom React components.\n    <button /> // HTML element\n    <Button /> // React component"
      ],
      [
        "What is the difference between HTML and JSX?",
        "HTML                           |  JSX\n  ---------------------------------------------------------\n  ~class~                        |  ~className~\n  ~for~                          |  ~htmlFor~\n  ~onclick~                      |  ~onClick~\n  Style as a string              |  Style as an object\n  Some tags can remain unclosed  |  All tags must be closed"
      ],
      [
        "Can we return multiple elements from a React component?",
        "Yes, but adjacent JSX elements must be wrapped inside a parent element or a Fragment.\n    return (\n      <>\n        <h1>Hello</h1>\n        <p>Welcome</p>\n      </>\n    );"
      ],
      [
        "What is a React Fragment?",
        "A Fragment allows us to group multiple elements without adding an extra HTML element to the DOM.\n    <React.Fragment>\n      <h1>Hello</h1>\n      <p>Welcome</p>\n    </React.Fragment>\nThe shorter syntax is ~<>...</>~."
      ],
      [
        "Can we use an `if` statement directly inside JSX?",
        "No. JSX curly braces accept JavaScript expressions, not statements. We can use an ~if~ statement outside JSX or use a ternary operator inside JSX."
      ],
      [
        "How do you write inline CSS in JSX?",
        "We pass a JavaScript object to the ~style~ attribute. CSS property names are generally written in camelCase.\n    <h1 style={{ color: \"red\", fontSize: \"20px\" }}>\n      Hello\n    </h1>"
      ],
      [
        "How do you write comments in JSX?",
        "{/* This is a JSX comment */}"
      ],
      [
        "Can JSX prevent XSS attacks?",
        "React escapes values inserted into JSX by default, which helps prevent cross-site scripting attacks. However, inserting unsafe raw HTML can still create security risks."
      ]
    ]
  },
  {
    "id": "rendering-elements-and-virtual-dom",
    "title": "Rendering Elements And Virtual Dom",
    "qs": [
      [
        "What is a React element?",
        "A React element is an object that describes what should appear on the screen.\n    const element = <h1>Hello</h1>;"
      ],
      [
        "What is the difference between an element and a component?",
        "An element describes a part of the UI. A component is a reusable function or class that can return React elements."
      ],
      [
        "What is the DOM?",
        "DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and modify."
      ],
      [
        "What is the Virtual DOM?",
        "The Virtual DOM is a lightweight representation of the UI kept in memory. React compares the previous and new UI representations to determine which changes are needed in the real DOM."
      ],
      [
        "What is the difference between the Real DOM and Virtual DOM?",
        "Real DOM                               |  Virtual DOM\n  ----------------------------------------------------------------------\n  Actual browser document                |  In-memory UI representation\n  Directly affects the browser document  |  Used to calculate UI changes\n  Managed by the browser                 |  Managed by React"
      ],
      [
        "What is reconciliation in React?",
        "Reconciliation is the process React uses to compare the previous and new UI trees and determine what needs to be updated."
      ],
      [
        "What is rendering in React?",
        "Rendering means React calls components to calculate what the UI should look like based on their current props and state."
      ],
      [
        "What is re-rendering in React?",
        "Re-rendering means React calls a component again to calculate its updated UI."
      ],
      [
        "What causes a component to re-render?",
        "A component can re-render when its state changes, its parent re-renders or a context value it uses changes."
      ],
      [
        "Does re-rendering update the entire DOM?",
        "No. React calculates the new UI and commits only the necessary DOM changes."
      ],
      [
        "What is the difference between the render phase and commit phase?",
        "During the render phase, React calculates what the UI should look like. During the commit phase, React applies the necessary changes to the DOM."
      ],
      [
        "How does React render an application into the browser?",
        "React uses ~createRoot()~ to create a root and ~render()~ to display the application inside a DOM element.\n    import { createRoot } from \"react-dom/client\";\n    createRoot(document.getElementById(\"root\"))\n      .render(<App />);"
      ],
      [
        "Are React elements mutable?",
        "No. React elements are immutable. After creating an element, we should not modify its properties. Instead, we create a new element."
      ]
    ]
  },
  {
    "id": "components",
    "title": "Components",
    "qs": [
      [
        "What is a component in React?",
        "A component is an independent and reusable piece of UI. It allows us to divide an application into smaller, manageable parts."
      ],
      [
        "What are the types of components in React?",
        "There are two main types: functional components and class components."
      ],
      [
        "What is a functional component?",
        "A functional component is a JavaScript function that returns JSX or other renderable React content.\n    function Welcome() {\n      return <h1>Hello</h1>;\n    }"
      ],
      [
        "What is a class component?",
        "A class component is a JavaScript class that extends ~React.Component~ and uses a ~render()~ method to return the UI.\n    class Welcome extends React.Component {\n      render() {\n        return <h1>Hello</h1>;\n      }\n    }"
      ],
      [
        "What is the difference between functional and class components?",
        "Functional component        |  Class component\n  ---------------------------------------------------------------------\n  JavaScript function         |  JavaScript class\n  Uses Hooks                  |  Uses class state and lifecycle methods\n  Does not require ~this~     |  Uses ~this~\n  Preferred for modern React  |  Common in older React code"
      ],
      [
        "Can functional components have state?",
        "Yes. Functional components can manage state using Hooks such as ~useState~ and ~useReducer~."
      ],
      [
        "What is a reusable component?",
        "A reusable component is a component that can be used in multiple places, often with different props."
      ],
      [
        "What is component nesting?",
        "Component nesting means using one component inside another component.\n    function App() {\n      return (\n        <>\n          <Header />\n          <Content />\n          <Footer />\n        </>\n      );\n    }"
      ],
      [
        "What is a pure component in React?",
        "A pure component should return the same UI for the same inputs and should not change external data during rendering."
      ],
      [
        "Can a component return `null`?",
        "Yes. Returning ~null~ means the component does not display anything on the screen.\n    function Message() {\n      return null;\n    }"
      ],
      [
        "Can we define a component inside another component?",
        "Technically yes, but we should avoid it. React may treat it as a new component type on every render, causing its state to reset."
      ]
    ]
  },
  {
    "id": "props",
    "title": "Props",
    "qs": [
      [
        "What are props in React?",
        "Props stand for properties. Props are read-only values that a parent component passes to a child component."
      ],
      [
        "How do you pass props from parent to child?",
        "We pass props as attributes when using the child component.\n    function App() {\n      return <Child name=\"Rahul\" />;\n    }\n    function Child(props) {\n      return <h1>{props.name}</h1>;\n    }"
      ],
      [
        "Can a child component modify its props?",
        "No. Props are read-only. If a child needs to change a value owned by its parent, it can call a function passed through props."
      ],
      [
        "Can we pass functions as props?",
        "Yes. We can pass functions as props so that a child component can communicate with its parent or request an update.\n    <Child onClick={handleClick} />"
      ],
      [
        "Can we pass arrays and objects as props?",
        "Yes. We can pass strings, numbers, booleans, arrays, objects, functions and React elements as props."
      ],
      [
        "What is props destructuring?",
        "Props destructuring allows us to access individual props directly instead of repeatedly writing ~props.propertyName~.\n    function Child({ name, age }) {\n      return <h1>{name} - {age}</h1>;\n    }"
      ],
      [
        "What are default props?",
        "Default props provide a default value when a prop is missing or ~undefined~.\n    function Welcome({ name = \"Guest\" }) {\n      return <h1>Hello {name}</h1>;\n    }"
      ],
      [
        "What is `props.children`?",
        "~props.children~ allows a component to receive and display content placed between its opening and closing tags.\n    function Container({ children }) {\n      return <div>{children}</div>;\n    }\n    <Container>\n      <h1>Hello</h1>\n    </Container>"
      ],
      [
        "What is prop drilling?",
        "Prop drilling means passing props through multiple levels of components to reach a deeply nested component, even when intermediate components do not need that data."
      ],
      [
        "How can we avoid prop drilling?",
        "We can use the Context API, component composition or a state management library such as Redux when appropriate."
      ],
      [
        "Can a child component send data to its parent?",
        "Yes. The parent passes a callback function as a prop. The child calls that function with the data it wants to send."
      ]
    ]
  },
  {
    "id": "state",
    "title": "State",
    "qs": [
      [
        "What is state in React?",
        "State is data that React remembers for a component between renders. When we update state, React can re-render the component and update the UI."
      ],
      [
        "What is the difference between props and state?",
        "Props                       |  State\n  -----------------------------------------------------------\n  Received from a parent      |  Managed by a component\n  Read-only                   |  Updated using a state setter\n  Used to pass data           |  Used to manage changing data\n  Can change between renders  |  Can change between renders\nInterview answer: Props are read-only values passed from parent to child, while state is data managed by a component. Updating state can trigger a re-render."
      ],
      [
        "What is the difference between state and `localStorage`?",
        "React state manages data used by the UI and normally starts fresh after a page reload. ~localStorage~ saves data in the browser so it can be retrieved after a page reload."
      ],
      [
        "Does updating `localStorage` automatically re-render a component?",
        "No. React does not track changes to ~localStorage~ automatically. We need to update React state or use another reactive mechanism to update the UI."
      ],
      [
        "What is `useState`?",
        "~useState~ is a React Hook that allows functional components to manage state.\n    const [count, setCount] = useState(0);"
      ],
      [
        "What does `useState` return?",
        "It returns an array containing two values: the current state value and a setter function used to update that state."
      ],
      [
        "Can we update state directly?",
        "No. We should use the state setter instead of directly modifying state.\n    // Incorrect\n    count = count + 1;\n    // Correct\n    setCount(count + 1);"
      ],
      [
        "Are state updates immediate?",
        "No. Calling a state setter schedules an update. The current event handler continues to see the state value from its current render."
      ],
      [
        "What is a state snapshot?",
        "State is a snapshot for each render. Every render receives its own state values, and calling a setter does not change those values inside an already running event handler."
      ],
      [
        "What is the output of this code?",
        "const [count, setCount] = useState(0);\n    function handleClick() {\n      setCount(count + 1);\n      console.log(count);\n    }\nAnswer: The console prints ~0~, but the next render receives ~1~. Calling the setter does not immediately change the current state snapshot."
      ],
      [
        "What happens if we call `setCount(count + 1)` twice?",
        "setCount(count + 1);\n    setCount(count + 1);\nAnswer: The count increases by one because both calls use the same state value from the current render."
      ],
      [
        "How can we increase the count by two?",
        "Use the functional updater form.\n    setCount(prev => prev + 1);\n    setCount(prev => prev + 1);\nEach updater receives the result of the previous queued update."
      ],
      [
        "What is batching in React?",
        "Batching means React groups multiple state updates together to reduce unnecessary renders."
      ],
      [
        "Can we have multiple states in one component?",
        "Yes. We can use multiple ~useState~ calls to manage different values.\n    const [name, setName] = useState(\"\");\n    const [age, setAge] = useState(0);\n    const [loading, setLoading] = useState(false);"
      ],
      [
        "How do you update an object in state?",
        "We create a new object using the spread operator and update the required property.\n    setUser(prev => ({\n      ...prev,\n      name: \"Aman\"\n    }));\nThis updates the name without removing other properties."
      ],
      [
        "How do you add an item to an array in state?",
        "We create a new array using the spread operator.\n    setItems(prev => [...prev, newItem]);"
      ],
      [
        "How do you remove an item from an array in state?",
        "We use ~filter()~ to create a new array without the selected item.\n    setItems(prev =>\n      prev.filter(item => item.id !== id)\n    );"
      ],
      [
        "How do you update an item in an array in state?",
        "We use ~map()~ to create a new array and update the matching item.\n    setItems(prev =>\n      prev.map(item =>\n        item.id === id\n          ? { ...item, name: \"Updated\" }\n          : item\n      )\n    );"
      ],
      [
        "Why should we not mutate state directly?",
        "React relies on state updates and reference comparisons. Directly mutating objects or arrays can prevent expected updates and create unexpected behavior."
      ],
      [
        "What happens if we set state to the same value?",
        "React can skip re-rendering when the new state value is equal to the previous value according to ~Object.is()~."
      ],
      [
        "What is derived state?",
        "Derived state is a value that can be calculated from existing props or state. We generally do not need to store it separately.\n    const fullName = firstName + \" \" + lastName;"
      ],
      [
        "Does React state persist after refreshing the page?",
        "No, not automatically. We can use browser storage, a database or another persistence mechanism to restore the value."
      ]
    ]
  },
  {
    "id": "component-lifecycle",
    "title": "Component Lifecycle",
    "qs": [
      [
        "What is the component lifecycle?",
        "The component lifecycle describes the different stages a component goes through, from being added to the UI until being removed.\n Mounting - Component appears on the screen\n Updating - Component receives updated props or state\n Unmounting - Component is removed from the screen"
      ],
      [
        "What is mounting?",
        "Mounting is the process of adding a component to the UI for the first time."
      ],
      [
        "What is updating?",
        "Updating happens when React renders a component again because of changes such as new props or state."
      ],
      [
        "What is unmounting?",
        "Unmounting happens when a component is removed from the UI."
      ],
      [
        "What are the main class component lifecycle methods?",
        "Method                     |  Purpose\n  -----------------------------------------------------------------------\n  ~constructor()~            |  Initializes the component\n  ~render()~                 |  Returns the UI\n  ~componentDidMount()~      |  Runs after mounting\n  ~componentDidUpdate()~     |  Runs after an update\n  ~componentWillUnmount()~   |  Runs before removal\n  ~shouldComponentUpdate()~  |  Controls whether an update should proceed"
      ],
      [
        "What is `componentDidMount()`?",
        "It is a class lifecycle method that runs after the component is mounted. It can be used for subscriptions, API requests and other setup work."
      ],
      [
        "What is `componentDidUpdate()`?",
        "It is a class lifecycle method that runs after the component has updated."
      ],
      [
        "What is `componentWillUnmount()`?",
        "It runs before a class component is removed. It is commonly used to clear timers, remove event listeners and clean up subscriptions."
      ],
      [
        "How do functional components handle lifecycle-related work?",
        "Functional components use Hooks such as ~useEffect~ to synchronize with external systems and perform cleanup. Hooks are not exact one-to-one replacements for class lifecycle methods."
      ],
      [
        "What is cleanup in React?",
        "Cleanup means removing subscriptions, timers or event listeners when they are no longer needed.\n    useEffect(() => {\n      const timer = setInterval(() => {\n        console.log(\"Running\");\n      }, 1000);\n      return () => clearInterval(timer);\n    }, []);"
      ]
    ]
  },
  {
    "id": "event-handling",
    "title": "Event Handling",
    "qs": [
      [
        "What is event handling in React?",
        "Event handling means performing an action when a user interacts with the application, such as clicking a button, typing or submitting a form."
      ],
      [
        "How is event handling different in HTML and React?",
        "React events use camelCase names and receive JavaScript functions instead of HTML attribute strings.\nHTML\n    <button onclick=\"handleClick()\">Click</button>\nReact\n    <button onClick={handleClick}>Click</button>"
      ],
      [
        "What is the difference between `onClick={handleClick}` and `onClick={handleClick()}`?",
        "~onClick={handleClick}~ passes the function to React, so React calls it when the user clicks.\n~onClick={handleClick()}~ calls the function immediately during rendering and passes its return value to ~onClick~."
      ],
      [
        "How do you pass an argument to an event handler?",
        "We use an arrow function.\n    <button onClick={() => handleClick(id)}>\n      Click\n    </button>\nReact calls the arrow function when the user clicks, and that function calls ~handleClick~ with the ID."
      ],
      [
        "What is a SyntheticEvent in React?",
        "SyntheticEvent is React's wrapper around native browser events. It provides a consistent event interface across browsers."
      ],
      [
        "What is `event.preventDefault()`?",
        "It prevents the browser's default behavior, such as submitting a form and reloading or navigating the page.\n    function handleSubmit(event) {\n      event.preventDefault();\n    }"
      ],
      [
        "What is event bubbling?",
        "Event bubbling means an event starts at the target element and then travels upward through its parent elements."
      ],
      [
        "What is `event.stopPropagation()`?",
        "It prevents an event from propagating further to other elements in the event path."
      ],
      [
        "What is the difference between `preventDefault()` and `stopPropagation()`?",
        "~preventDefault()~ stops the browser's default action, while ~stopPropagation()~ stops the event from traveling further through the event path."
      ],
      [
        "How do you get the value of an input from an event?",
        "We use ~event.target.value~.\n    function handleChange(event) {\n      console.log(event.target.value);\n    }"
      ],
      [
        "What is event capturing?",
        "Event capturing is the phase where an event travels from ancestor elements toward the target element.\nIn React, we can use ~onClickCapture~ to handle the capture phase."
      ]
    ]
  },
  {
    "id": "conditional-rendering",
    "title": "Conditional Rendering",
    "qs": [
      [
        "What is conditional rendering in React?",
        "Conditional rendering means showing different UI based on a condition. We can use it to display loading messages, errors or different content depending on the current data."
      ],
      [
        "What are the different ways to perform conditional rendering?",
        "We can use ~if...else~, ternary operators, logical ~&&~, switch statements and early returns."
      ],
      [
        "How do you use `if...else` for conditional rendering?",
        "if (isLoggedIn) {\n      return <Dashboard />;\n    } else {\n      return <Login />;\n    }"
      ],
      [
        "How do you use a ternary operator in React?",
        "{isLoggedIn ? <Dashboard /> : <Login />}\nThe first component is displayed when the condition is true, and the second is displayed when it is false."
      ],
      [
        "What is the logical `&&` operator in conditional rendering?",
        "It allows us to display content only when a boolean condition is true.\n    {isLoading && <p>Loading...</p>}"
      ],
      [
        "What is the difference between `&&` and a ternary operator?",
        "I use ~&&~ when I only want to show something if a condition is true. I use a ternary when I want to choose between two different things."
      ],
      [
        "How do you prevent a component from rendering any content?",
        "Return ~null~ from the component.\n    if (!isVisible) {\n      return null;\n    }"
      ],
      [
        "What is the problem with using a number before `&&`?",
        "{items.length && <List />}\nIf the array is empty, React may display ~0~ instead of displaying nothing.\nThe correct approach is:\n    {items.length > 0 && <List />}"
      ],
      [
        "How do you handle loading, error and success conditions?",
        "if (loading) return <p>Loading...</p>;\n    if (error) return <p>Something went wrong</p>;\n    return <Data />;"
      ]
    ]
  },
  {
    "id": "lists-and-keys",
    "title": "Lists And Keys",
    "qs": [
      [
        "How do you render a list in React?",
        "We generally use JavaScript's ~map()~ method to convert array items into React elements.\n    {users.map(user => (\n      <p key={user.id}>{user.name}</p>\n    ))}"
      ],
      [
        "What is a key in React?",
        "A key is a special property that gives an item a stable identity within a list."
      ],
      [
        "Why do we need keys in React lists?",
        "When I render a list using ~map~, I give each item a key so React can match it to the same item from the previous render. This helps React keep the correct identity and state when items are added, removed or reordered."
      ],
      [
        "Why should we avoid using array indexes as keys?",
        "An index represents an item's position, not its actual identity. If items are added, removed or reordered, React may associate the previous item's state with the wrong item.\nWhat happens when a new item is inserted?\n  Before insertion  |  After insertion\n  ------------------------------------\n  Key 0 - Aman      |  Key 0 - Sumit\n  Key 1 - Rahul     |  Key 1 - Aman\n  Key 2 - Rohit     |  Key 2 - Rahul\n                    |  Key 3 - Rohit\nKey 0 previously belonged to Aman but now belongs to Sumit. A stable ID avoids this identity problem."
      ],
      [
        "When is it acceptable to use an index as a key?",
        "An index can be acceptable when the list is static and its items will not be added, removed or reordered. A stable ID is generally preferred."
      ],
      [
        "What happens when we do not provide a key?",
        "React displays a warning in development. It may fall back to positional matching, which can cause incorrect state preservation when the list changes."
      ],
      [
        "Do keys need to be globally unique?",
        "No. Keys only need to be unique among sibling elements in the same list."
      ],
      [
        "Can we access `key` through props?",
        "No. ~key~ is a special React property. If the child needs the ID, we must pass it separately.\n    <User key={user.id} id={user.id} />"
      ],
      [
        "Can we use random numbers as keys?",
        "We should avoid generating random keys during rendering because they change on every render. React may recreate components and lose their previous state."
      ],
      [
        "Does a key prevent a component from re-rendering?",
        "No. A key helps React identify elements between renders. It does not automatically prevent a component from re-rendering."
      ],
      [
        "What happens if a component's key changes?",
        "React treats it as a different component identity. The previous component is removed, and a new component is created with fresh state."
      ]
    ]
  },
  {
    "id": "forms-and-controlled-components",
    "title": "Forms And Controlled Components",
    "qs": [
      [
        "How do we handle forms in React?",
        "We can use React state to manage input values, ~onChange~ to update them and ~onSubmit~ to handle form submission."
      ],
      [
        "What is a controlled component?",
        "A controlled input gets its displayed value from React state. When the user types, ~onChange~ updates the state, and React displays the updated value.\n    const [name, setName] = useState(\"\");\n    return (\n      <input\n        value={name}\n        onChange={e => setName(e.target.value)}\n      />\n    );"
      ],
      [
        "What is an uncontrolled component?",
        "An uncontrolled input manages its own current value through the DOM. We can access that value using a ref or form submission.\n    const inputRef = useRef(null);\n    return <input ref={inputRef} />;"
      ],
      [
        "What is the difference between controlled and uncontrolled components?",
        "Controlled                         |  Uncontrolled\n  -----------------------------------------------------------------------------\n  Value managed by React             |  Value managed by DOM\n  Uses ~value~ or ~checked~          |  Uses ~defaultValue~ or ~defaultChecked~\n  Commonly uses state                |  Can use refs\n  Easy to synchronize with React UI  |  Useful for simpler form handling"
      ],
      [
        "What is the purpose of `value` in a controlled input?",
        "The ~value~ property tells React what value should currently be displayed in the input."
      ],
      [
        "What is the purpose of `onChange`?",
        "~onChange~ handles changes made by the user and allows us to update React state."
      ],
      [
        "What happens if we provide `value` without `onChange`?",
        "The input becomes effectively read-only unless its value is updated externally. React may also display a warning if ~readOnly~ is not specified."
      ],
      [
        "What is the difference between `value` and `defaultValue`?",
        "~value~ controls the current input value. ~defaultValue~ only sets the initial value of an uncontrolled input."
      ],
      [
        "How do you handle form submission?",
        "function handleSubmit(e) {\n      e.preventDefault();\n      console.log(name);\n    }\n    return (\n      <form onSubmit={handleSubmit}>\n        <input\n          value={name}\n          onChange={e => setName(e.target.value)}\n        />\n        <button type=\"submit\">Submit</button>\n      </form>\n    );"
      ],
      [
        "How do you handle multiple inputs using one function?",
        "We use the input's ~name~ property to identify which state property needs to be updated.\n    const [form, setForm] = useState({\n      name: \"\",\n      email: \"\"\n    });\n    function handleChange(e) {\n      const { name, value } = e.target;\n      setForm(prev => ({\n        ...prev,\n        [name]: value\n      }));\n    }"
      ],
      [
        "How do you handle checkboxes in React?",
        "We use ~checked~ and ~event.target.checked~.\n    const [checked, setChecked] = useState(false);\n    <input\n      type=\"checkbox\"\n      checked={checked}\n      onChange={e => setChecked(e.target.checked)}\n    />"
      ],
      [
        "How do you handle a select dropdown?",
        "const [city, setCity] = useState(\"Patna\");\n    <select\n      value={city}\n      onChange={e => setCity(e.target.value)}\n    >\n      <option value=\"Patna\">Patna</option>\n      <option value=\"Delhi\">Delhi</option>\n    </select>"
      ],
      [
        "How do you reset a controlled form?",
        "We reset the state values to their initial values.\n    setName(\"\");\n    setEmail(\"\");"
      ],
      [
        "How do you validate forms in React?",
        "We check the input values against required conditions and display error messages when the values are invalid."
      ],
      [
        "Is a file input controlled or uncontrolled?",
        "A file input is uncontrolled because its selected file value can only be set by the user. We can access selected files using ~event.target.files~."
      ],
      [
        "Can we switch an input from uncontrolled to controlled?",
        "We should avoid switching an input between controlled and uncontrolled during its lifetime. For a controlled text input, initialize its state with an empty string instead of ~undefined~."
      ]
    ]
  },
  {
    "id": "lifting-state-up",
    "title": "Lifting State Up",
    "qs": [
      [
        "What is lifting state up in React?",
        "Lifting state up means moving shared state to the closest common parent component so multiple child components can access and update the same data."
      ],
      [
        "Why do we lift state up?",
        "We lift state up to share data between components, keep them synchronized and avoid storing duplicate state."
      ],
      [
        "How do two sibling components communicate?",
        "We store the shared state in their closest common parent. The parent passes the value and update functions to both children through props."
      ],
      [
        "If one child updates the parent's state, how does the other child receive the updated value?",
        "When one child calls the update function, the parent's state changes. The parent renders again and passes the updated value to both children through props."
      ],
      [
        "What is a single source of truth?",
        "A single source of truth means keeping each piece of shared state in one place instead of maintaining multiple copies that may become inconsistent."
      ],
      [
        "What is the difference between lifting state up and Context API?",
        "Lifting state up shares state through a common parent using props. Context API allows components deeper in the tree to access shared values without manually passing props through every intermediate component."
      ],
      [
        "Should all state be stored in the parent component?",
        "No. State should stay as close as possible to the components that need it. We lift it only when multiple components need to share it."
      ]
    ]
  },
  {
    "id": "composition-vs-inheritance",
    "title": "Composition Vs Inheritance",
    "qs": [
      [
        "What is component composition?",
        "Component composition means combining smaller reusable components to create larger and more complex components."
      ],
      [
        "What is inheritance?",
        "Inheritance is an object-oriented programming concept where a class receives properties and methods from another class."
      ],
      [
        "Why does React prefer composition over inheritance?",
        "Composition makes components more flexible, reusable and easier to maintain. We can combine components using props and children instead of creating complicated class hierarchies."
      ],
      [
        "What is containment in React?",
        "Containment means creating a component that can display arbitrary content passed through ~children~.\n    function Card({ children }) {\n      return <div className=\"card\">{children}</div>;\n    }"
      ],
      [
        "What is specialization in React?",
        "Specialization means creating a more specific component using a general reusable component.\n    function Button({ text }) {\n      return <button>{text}</button>;\n    }\n    function SubmitButton() {\n      return <Button text=\"Submit\" />;\n    }"
      ],
      [
        "Can we pass a component as a prop?",
        "Yes. We can pass a React element or component reference as a prop to create flexible and reusable UI.\n    function Layout({ header }) {\n      return <div>{header}</div>;\n    }\n    <Layout header={<Header />} />"
      ],
      [
        "What is the difference between composition and prop drilling?",
        "Composition combines components and passes content where needed. Prop drilling passes data through multiple intermediate component levels."
      ]
    ]
  },
  {
    "id": "thinking-in-react",
    "title": "Thinking In React",
    "qs": [
      [
        "What does Thinking in React mean?",
        "Thinking in React is an approach to building applications by dividing the UI into components, identifying the required state and organizing data flow."
      ],
      [
        "What are the five steps of Thinking in React?",
        "1. Break the UI into a component hierarchy.\n2. Build a static version of the UI.\n3. Identify the minimum required state.\n4. Identify where the state should live.\n5. Add inverse data flow using callbacks."
      ],
      [
        "How do you decide whether a value should be state?",
        "A value may need state if it changes over time, affects the UI and cannot be calculated from existing props or state."
      ],
      [
        "What should not be stored in state?",
        "Static values and values that can be calculated directly from existing props or state generally should not be stored separately."
      ],
      [
        "What is inverse data flow?",
        "Inverse data flow means allowing a child to request changes to parent state using callback functions passed through props."
      ],
      [
        "How do you decide where state should live?",
        "Identify all components that need the state and place it in their closest common parent."
      ],
      [
        "How do you decide when to create a separate component?",
        "We create a separate component when a part of the UI has its own responsibility, needs to be reused or becomes complex enough to benefit from separation."
      ]
    ]
  }
];

export { mainConcepts };
