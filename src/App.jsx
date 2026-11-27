import Welcome from "./components/Welcome";
import Person from "./components/Person";
export default function App(){
  return(
    <div>
    <Welcome/>
    <Person name="Anup" age={30}/>
    </div>
  )
}