import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookingMovie from "./page/BookingMovie";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<BookingMovie />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

