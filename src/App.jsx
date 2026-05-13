import Books from "./components/Books";
import {books} from "./constants/MackBook";
import Layouts from "./Layouts/Layouts";
function App() {
  return (
    <Layouts>
      <div>
        <Books/>
        <h1>Book App Starting Files</h1>
      </div>
    </Layouts>
  );
}

export default App;
