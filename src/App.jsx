import Router from "./components/Router";
import StateProvider from "./Context/State";
function App(){
  return (
    <StateProvider>
      <Router />
    </StateProvider>
  );
}

export default App;
