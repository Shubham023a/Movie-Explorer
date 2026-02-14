import Home from "./Pages/Home";
import Movie from "./Pages/Movie";
import Movie_Details from "./Pages/Movie_Details";
import Favourite from "./Pages/Favourite";
import Error from "./Pages/Error";
import { BrowserRouter,Routes,Route } from "react-router-dom";

const App = () => {
  return(
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Home/>}/>
      <Route path="/movies" element={<Movie/>}/>
          <Route path="/moive-details" element={<Movie_Details/>}/>
              <Route path="/fav" element={<Favourite/>}/>
                  <Route path="/*" element={<Error/>}/>


    </Routes>
    </BrowserRouter>
  );
};
export default App;