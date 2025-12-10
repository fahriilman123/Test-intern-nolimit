import { useState } from "react";
import SearchInput from "./components/SearchInput";
import UserList from "./components/UserList";

function App() {
  const [searchText, setSearchText] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h1>User List</h1>
      <SearchInput searchText={searchText} setSearchText={setSearchText} />
      <UserList searchText={searchText} />
    </div>
  );
}

export default App;
